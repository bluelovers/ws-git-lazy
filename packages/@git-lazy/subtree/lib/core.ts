import {
	EnumSubtreeCmd,
	IOptionsCommon,
	IOptionsRuntime,
	IOptionsCore,
	IOptionsCoreWithHandlers,
	IOptionsSplit, IOptions,
} from './types';
import { handlePrefix, assertString, handlePrefixPath } from './util';
import { crossSpawnGitAsync } from '@git-lazy/spawn';
import { handleGitPath } from './util/git';

/**
 * 處理並解析選項物件為完整的運行時選項
 *
 * 此函式是選項處理的核心邏輯，負責：
 * 1. 解析 cwd 和 git root 路徑
 * 2. 處理 prefix 路徑格式並判斷類型
 * 3. 呼叫自訂處理器（若存在）或套用預設值
 * 4. 驗證關鍵欄位是否為有效字串
 *
 * @typeParam O - 選項型別，預設為 IOptionsCommon
 * @param options - 原始選項物件
 * @returns 完整的運行時選項物件
 *
 * @example
 * ```typescript
 * const runtime = handleOptions({
 *   prefix: 'packages/my-lib',
 *   remote: 'origin',
 *   branch: 'main',
 * });
 * // => { options, cwd, root, remote, branch, prefixType, prefix, prefixPath }
 * ```
 */
export function handleOptions<O extends IOptions = IOptionsCommon>(options: O): IOptionsRuntime<O>
{
	/** 解析工作目錄和 git 倉庫根目錄 */
	let { cwd, root } = handleGitPath(options);

	/** 處理 prefix 路徑格式並判斷類型 */
	let { prefix, prefixType } = handlePrefix(options.prefix);

	/**
	 * 處理 prefix 路徑（使用自訂處理器或預設處理器）
	 */
	let { prefixPath } = (options.handlers?.handlePrefixPath ?? handlePrefixPath)({
		prefix,
		prefixType,
		root,
		cwd,
	});

	/** 建立選項副本以供處理器使用 */
	let options2 = {
		...options,
	}

	/**
	 * 若有自訂 handleValue 處理器，使用它來轉換選項
	 * 否則套用預設值：branch 預設為 'master'，remote 預設為 name
	 */
	if (options.handlers?.handleValue)
	{
		options = options.handlers.handleValue(options2 as any) as O;
	}
	else
	{
		options2.branch = options2.branch ?? 'master';
		options2.remote = options2.remote ?? options2.name;
	}

	let { remote, branch, } = options2;

	/** 組裝完整的運行時選項物件 */
	let data: IOptionsRuntime<O> = {
		options,
		cwd,
		root,

		remote,
		branch,

		prefixType,
		prefix,
		prefixPath,
	}

	/**
	 * 驗證選項值（使用自訂斷言或預設斷言）
	 * 預設斷言會檢查 remote 和 branch 是否為非空字串
	 */
	if (options.handlers?.assertValue)
	{
		options.handlers.assertValue(data as any)
	}
	else
	{
		assertString(data.remote, 'remote');
		assertString(data.branch, 'branch');
	}

	/** 驗證 root 和 prefixPath 必須為非空字串 */
	assertString(data.root, 'root');
	assertString(data.prefixPath, 'prefix');

	return data
}

/**
 * 將選項轉換為 git subtree 命令的參數陣列
 *
 * 用於 add/push/pull 命令，不包含 split 特有的參數
 *
 * @param cmd - subtree 命令類型
 * @param opts - 運行時選項物件
 * @returns git 命令參數陣列
 *
 * @example
 * ```typescript
 * unparseCmd(EnumSubtreeCmd.add, {
 *   remote: 'origin',
 *   branch: 'main',
 *   prefixPath: 'packages/my-lib',
 *   options: { squash: true },
 *   // ... other fields
 * });
 * // => ['subtree', 'add', 'origin', 'main', '--prefix', 'packages/my-lib', '--squash']
 * ```
 */
export function unparseCmd(cmd: EnumSubtreeCmd, opts: IOptionsRuntime)
{
	return [
		'subtree',
		cmd,
		opts.remote,
		opts.branch,
		'--prefix',
		opts.prefixPath,
		/** 若啟用 squash 選項，添加 --squash 參數以壓縮提交記錄 */
		...(opts.options.squash ? ['--squash'] : []),
	]
}

/**
 * 執行 git subtree 命令
 *
 * 使用 crossSpawnGitAsync 執行 git 命令，並將輸出繼承到父進程
 *
 * @param cmd - subtree 命令類型
 * @param opts - 運行時選項物件
 * @returns Git 命令執行結果
 */
export function _cmd(cmd: EnumSubtreeCmd, opts: IOptionsRuntime)
{
	return crossSpawnGitAsync('git', unparseCmd(cmd, opts), {
		cwd: opts.root,
		stdio: 'inherit',
	})
}

/**
 * 高層級 API：處理選項並執行 git subtree 命令
 *
 * 結合 handleOptions 和 _cmd，提供簡化的呼叫介面
 *
 * @param cmd - subtree 命令類型
 * @param options - 原始選項物件
 * @returns Git 命令執行結果
 *
 * @example
 * ```typescript
 * await _call(EnumSubtreeCmd.add, {
 *   prefix: 'packages/my-lib',
 *   remote: 'origin',
 *   branch: 'main',
 * });
 * ```
 */
export function _call(cmd: EnumSubtreeCmd, options: IOptionsCommon)
{
	let opts = handleOptions(options)

	return _cmd(cmd, opts)
}
