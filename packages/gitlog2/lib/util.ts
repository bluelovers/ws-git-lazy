import { array_unique } from 'array-hyper-unique';
import debug0 from 'debug';
import { existsSync } from "fs";
import { decode as _decode } from 'git-decode';
import {
	defaultOptions,
	delimiter, EnumFileStatus, EnumPrettyFormatFlags, EnumPrettyFormatMark,
	fields,
	ICommands, IFieldsArray,
	IOptions, IOptionsGitFlogs, IOptionsGitWithValue, IOptionsGitFlogsExtra,
	IParseCommit,
	IReturnCommits,
	IRuntime,
	KEY_ORDER,
	notOptFields,
	IBuildCommands,
} from './type';
import extend from 'lodash.assign';
import _decamelize from 'decamelize';
import { sortObjectKeys } from 'sort-object-keys2';
import { SpawnSyncOptions, SpawnSyncReturns } from 'cross-spawn-extra';
import { LF } from 'crlf-normalize';
import { GitExecMaxBuffer } from '@git-lazy/const';
import { crossSpawnOutput } from '@lazy-spawn/stringify';

export const debug = debug0('gitlog');

/**
 * 驗證 repo 路徑存在，並補齊選項與 execOptions 的預設值
 *
 * @param options - 使用者傳入的選項
 * @returns 經合併預設值後的選項
 * @throws Error repo 未提供或路徑不存在
 */
export function handleOptions(options: IOptions)
{
	/** repo 路徑：優先取 options.repo，未設定時回退至 options.cwd */
	const REPO = (options.repo && options.repo != null) ? options.repo : options.cwd;

	/** repo 未提供或路徑不存在時立即失敗，避免後續在無效路徑下執行 git */
	if (!REPO) throw new Error(`Repo required!, but got "${REPO}"`);
	if (!existsSync(REPO)) throw new Error(`Repo location does not exist: "${REPO}"`);

	/** execOptions 預設值：cwd 指向 REPO，並啟用 stripAnsi 以去除 ANSI 轉義字元 */
	let defaultExecOptions: SpawnSyncOptions = {
		cwd: REPO,
		stripAnsi: true,
	};

	/**
	 * 套用預設值：以 defaultOptions 與 defaultExecOptions 補齊未設定項目，
	 * 使用者傳入的選項優先保留
	 */
	options = extend({}, defaultOptions, { execOptions: defaultExecOptions }, options);
	options.execOptions = extend(options.execOptions, defaultExecOptions);

	/** 未指定 maxBuffer 時補上 GitExecMaxBuffer 上限，避免大型倉庫的輸出被截斷 */
	options.execOptions.maxBuffer ??= GitExecMaxBuffer;

	/**
	 * returnAllFields 開啟時改以全部欄位解析，
	 * 並在已啟用 nameStatus 且未明確設定時，自動開啟 nameStatusFiles 以列出變更檔案
	 */
	if (options.returnAllFields)
	{
		options.fields = [].concat(Object.keys(fields));

		if (options.nameStatus && typeof options.nameStatusFiles == 'undefined')
		{
			options.nameStatusFiles = true;
		}
	}

	return options;
}

/**
 * 組裝 git log 指令：依序加入數量限制、布林旗標、自訂欄位格式、branch 與檔案路徑
 *
 * @param options - 已由 handleOptions 補齊預設值的選項
 * @returns git 執行檔與指令參數陣列
 * @throws TypeError 檔案清單為空，或非單一檔案時啟用 follow
 */
export function buildCommands(options: IOptions): IBuildCommands
{
	/** 基礎指令為 git log，後續依選項逐段追加參數 */
	let bin = 'git';
	let commands: ICommands = [
		'log',
	];

	/** 複製偵測 (findCopiesHarder) 與全分支範圍 (all) 旗標 */
	commands = addFlagsBool(commands, options, [
		'findCopiesHarder',
		'all',
	]);

	/** number 大於 0 時以 -n 限制回傳的 commit 筆數 */
	if (options.number > 0)
	{
		commands.push('-n', options.number);
	}

	/** 合併相關篩選旗標：排除合併提交 (noMerges) 與僅追蹤第一父線 (firstParent) */
	commands = addFlagsBool(commands, options, [
		'noMerges',
		'firstParent',
	]);

	/** displayFilesChangedDuringMerge 開啟時加入 -m，以列出合併提交期間變更的檔案 */
	if (options.displayFilesChangedDuringMerge)
	{
		commands.push('-m');
	}

	commands = addOptional(commands, options);

	commands = addPrettyFormat(commands, options, EnumPrettyFormatFlags.PRETTY);

	/** 指定 branch 時追加至指令尾端，作為 git log 的版本範圍 (Revision Range) */
	if (options.branch)
	{
		commands.push(options.branch);
	}

	/** 檔案狀態與歷史簡化相關旗標 */
	commands = addFlagsBool(commands, options, [
		'nameStatus',
		'merges',
		'fullHistory',
		'sparse',
		'simplifyMerges',
	]);

	/**
	 * 指定檔案時以 -- 分隔路徑參數；follow 僅支援單一檔案，
	 * 未提供檔案卻啟用 follow 時直接拒絕
	 */
	if (options.file || options.files && options.files.length)
	{
		/** 合併單檔與多檔選項，過濾未設定的空值 */
		let ls = [options.file].concat(options.files || []).filter(v => v != null);

		/** 過濾後仍無任何路徑時拒絕執行 */
		if (!ls.length)
		{
			throw new TypeError(`file list is empty`);
		}

		commands = addFlagsBool(commands, options, [
			'follow',
		]);

		commands.push('--', ...ls);
	}
	else if (options.follow)
	{
		throw new TypeError(`options.follow works only for a single file`)
	}

	debug('command', options.execOptions, commands);

	return { bin, commands }
}

/**
 * 建立除錯用執行期變數 (Runtime) 物件，統一收納本次執行 git 的指令脈絡
 *
 * @param bin - 執行 git 的可執行檔 (Executable)
 * @param commands - 傳入 git 的參數陣列
 * @returns 含 bin、commands 與最終完整指令的執行期變數
 */
export function createRuntime<CP = unknown>(cmdResult: IBuildCommands, child: CP): IRuntime<CP>
{
	/** 以空白串接 bin 與參數，還原可直接複製執行的完整指令 */
	return {
		...cmdResult,
		command: [cmdResult.bin, ...cmdResult.commands].join(' '),
		child,
	};
}

export function addPrettyFormat(commands: ICommands, options: IOptions, flagName = EnumPrettyFormatFlags.PRETTY)
{
	/**
	 * 組建自訂輸出格式：以 BEGIN / END 標記包夾，各欄位以分隔符 (Delimiter) 串接，
	 * 遇未註冊欄位會擲出 RangeError
	 */
	let command: string = (options.fields as string[]).reduce((command: string[], field) =>
		{
			if (!fields[field] && notOptFields.indexOf(field) === -1) throw new RangeError('Unknown field: ' + field);

			command.push(EnumPrettyFormatMark.DELIMITER + fields[field]);

			return command;
		}, [`${toFlag(flagName)}=${EnumPrettyFormatMark.BEGIN}`])
		.concat([EnumPrettyFormatMark.END])
		.join(EnumPrettyFormatMark.JOIN);

	commands.push(command);

	return commands
}

/**
 * 還原 git 輸出路徑中的引號與轉義字元，非轉義路徑原樣回傳
 */
export function decode(file: string): string
{
	/**
	 * git 輸出的路徑若帶雙引號或八進位轉義 (Octal Escape)，
	 * 先去除外層引號再還原為原始路徑字串
	 */
	if (file.indexOf('"') == 0 || file.match(/(?:\\(\d{3}))/))
	{
		file = file.replace(/^"|"$/g, '');

		file = _decode(file);
	}

	return file;
}

/**
 * 駝峰命名 (CamelCase) 轉為以 - 分隔的 kebab-case
 */
export function decamelize(key: string): string
{
	return _decamelize(key, { separator: '-' })
}

/**
 * 選項名轉為 --kebab-case 形式的指令旗標
 */
export function toFlag(key: string)
{
	return '--' + decamelize(key);
}

/**
 * 將已啟用的布林選項轉為對應旗標 (Boolean Flag) 並加入指令
 */
export function addFlagsBool(commands: ICommands, options: IOptions, flagNames: (keyof IOptionsGitFlogs)[])
{
	for (let k of flagNames)
	{
		if (options[k])
		{
			commands.push(toFlag(k))
		}
	}

	return commands
}

/**
 * 將帶值的可選參數 (Value Option) 以 --key=value 形式加入指令
 */
export function addOptional(commands: ICommands, options: IOptions)
{
	let cmdOptional: (keyof IOptionsGitWithValue)[] = [
		'author',
		'since',
		'after',
		'until',
		'before',
		'committer',
		'skip',
	];
	for (let k of cmdOptional)
	{
		if (options[k])
		{
			commands.push(`--${k}=${options[k]}`)
		}
	}
	return commands
}

/**
 * 依欄位索引解析單一欄位值：tags 拆為陣列、時間轉為整數，其餘維持字串
 */
export function parseCommitFields(parsed: IParseCommit, commitField: string, index: number, fields: IFieldsArray)
{
	let key = fields[index];

	switch (key)
	{
		case 'tags':
			/** tag 欄位格式為 "tag: a, b"：僅取首次出現後的內容，再以逗號拆出各標籤 */
			let tags = [];
			let start = commitField.indexOf('tag: ');
			if (start >= 0)
			{
				commitField
					.substr(start + 5)
					.trim()
					.split(',')
					.forEach(function (tag)
					{
						tags.push(tag.trim());
					})
				;
			}
			parsed[key] = tags;
			break;
		case 'authorDateUnixTimestamp':
		case 'committerDateUnixTimestamp':
			/** 時間欄位轉為 Unix 時間戳 (Unix Timestamp) 整數 */
			parsed[key] = parseInt(commitField);
			break;
		default:
			// @ts-ignore
			parsed[key] = commitField;
			break;
	}

	return parsed;
}

/**
 * 將 git log 輸出的原始區塊解析為結構化 commit 物件列表
 */
export function parseCommits(commits: string[], options: IOptions): IReturnCommits
{
	let { fields, nameStatus } = options;

	return commits.map(function (_commit, _index)
	{
		//console.log(_commit);

		/** END 標記切出欄位區段與 nameStatus 區段，欄位區段再以分隔符拆成原始字串 */
		let parts = _commit.split(EnumPrettyFormatMark.END);

		let commit = parts[0].split(delimiter);

		let nameStatusFiles: IParseCommit["fileStatus"] = [];

		/** 存在 nameStatus 區段時解析檔案狀態 */
		if (parts[1])
		{
			/** 去除前導空白後依換行 (LF) 切出各檔案狀態列 */
			let parseNameStatus = parts[1].trimLeft().split(LF);

			/** 移除結尾可能存在的空字串，避免產生空的檔案狀態列 */
			if (parseNameStatus[parseNameStatus.length - 1] === '')
			{
				parseNameStatus.pop()
			}

			parseNameStatus = parseNameStatus
				/** 每行以分隔符切成欄位陣列 */
				.map(function (d, i)
				{
					return d.split(delimiter);
				})
				/**
				 * 每列首欄為狀態碼 (Status)、末欄為 commit 內的檔案路徑；
				 * 中間欄位是改名或複製前的舊路徑
				 */
				.reduce(function (a, b)
				{
					/** 取首欄狀態與末欄路徑組成一筆，路徑先還原轉義 */
					let tempArr: [EnumFileStatus, string] = [b[0] as EnumFileStatus, b[b.length - 1]];

					tempArr[1] = decode(tempArr[1]);

					// @ts-ignore
					nameStatusFiles.push(tempArr);

					/** 中間欄位存在時逐一處理對應舊路徑 */
					for (let i = 1, len = b.length - 1; i < len; i++)
					{
						/**
						 * 狀態為 R (Renamed) 時，舊路徑額外記錄成一筆刪除 (Deleted)；
						 * C (Copied) 不需要刪除原檔，故不處理
						 */
						if (b[0].slice(0, 1) === EnumFileStatus.RENAMED)
						{
							tempArr.push(EnumFileStatus.DELETED, b[i]);
							// @ts-ignore
							nameStatusFiles.push([EnumFileStatus.DELETED, decode(b[i])]);
						}
					}

					return a.concat(tempArr);
				}, [])
			;

			/** 檔案狀態欄位接在一般欄位之後，一併交由後續欄位解析 */
			commit = commit.concat(parseNameStatus)
		}

		debug('commit', commit);

		/** 分隔符位於欄位之前，首元素必為空字串；移除後欄位才能與 fields 對齊 */
		commit.shift();

		/** 保留原始索引 _index，供呼叫端對照輸出前的位置 */
		let parsed: IParseCommit = {
			_index,
		};

		if (nameStatus)
		{
			/** 先為非選填欄位建立空陣列，供後續累積多筆檔案狀態值 */
			notOptFields.forEach(function (d)
			{
				parsed[d] = [];
			})
		}

		/** 依序解析各欄位：索引落在 fields 內為一般欄位，超出部分為 nameStatus 追加欄位 */
		commit.forEach(function (commitField, index)
		{
			if (fields[index])
			{
				parsed = parseCommitFields(parsed, commitField, index, fields);
			}
			else
			{
				if (nameStatus)
				{
					/** 欄位索引超出 fields 後以除法循環取餘，依 notOptFields 順序累積 nameStatus 的多筆值 */
					let pos = (index - fields.length) % notOptFields.length;

					debug('nameStatus', (index - fields.length), notOptFields.length, pos, commitField);
					parsed[notOptFields[pos]].push(commitField)
				}
			}
		});

		if (nameStatus && options.nameStatusFiles)
		{
			/** 以去重後的檔案狀態清單寫入 fileStatus */
			parsed.fileStatus = array_unique(nameStatusFiles) as typeof nameStatusFiles;
		}

		/** 依 KEY_ORDER 固定回傳欄位順序，便於序列化後比對 */
		// @ts-ignore
		parsed = sortObjectKeys(parsed, KEY_ORDER);

		return parsed
	})
}

/**
 * 將 spawn 的 stdout 解碼為字串後，切分並解析為 commit 列表
 */
export function parseCommitsStdout(options: IOptions, stdout: SpawnSyncReturns["output"] | Buffer): IReturnCommits
{
	let str: string;

	debug('stdout', stdout);

	/**
	 * 允許以 fnHandleBuffer 自訂 buffer 解碼方式，
	 * 未提供時直接取 spawn 輸出文字
	 */
	if (options.fnHandleBuffer)
	{
		str = options.fnHandleBuffer(stdout)
	}
	else
	{
		str = crossSpawnOutput(stdout)
	}

	//console.log(str);

	/** 以 BEGIN 標記切出各筆 commit，開頭的空片段直接捨棄 */
	let commits: unknown[] = str.split(EnumPrettyFormatMark.BEGIN);
	if (commits[0] === '')
	{
		commits.shift()
	}
	debug('commits', commits);

	commits = parseCommits(commits as string[], options);

	debug('commits:parsed', commits);

	return commits as IReturnCommits;
}

/**
 * 非同步回呼 (Async Callback) 簽名：失敗分支回傳 error，成功分支 error 型別為 never；
 * 第三參數為除錯用執行期變數 (Runtime)，可取得最終用於執行 git 的指令
 */
export interface IAsyncCallback<E = ReturnType<typeof createError>>
{
	(error: E, commits: IReturnCommits, runtime: IRuntime): void,

	(error: never, commits: IReturnCommits, runtime: IRuntime): void,
}

/**
 * 建立錯誤物件並將附加資料掛上 error.data，供呼叫端取得執行脈絡
 */
export function createError<D extends any, E extends Error>(message?, data?: D, err?: {
	new(): E,
	new(...argv): E,
}): E & {
	data: D,
}
{
	/** 未指定建構子 (Constructor) 時退回內建 Error */
	// @ts-ignore
	err = err || Error;

	/** message 已是 Error 時直接沿用，否則以 err 建構子建立新錯誤 */
	let e = message instanceof Error ? message : new err(message);

	// @ts-ignore
	e.data = data;

	// @ts-ignore
	return e;
}
