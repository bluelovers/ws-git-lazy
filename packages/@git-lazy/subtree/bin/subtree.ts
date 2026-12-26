#!/usr/bin/env node

/**
 * Git Subtree CLI 工具
 *
 * 提供命令列介面來執行 git subtree 操作，
 * 支援 add/push/pull/split 四種命令
 *
 * @example
 * ```bash
 * # 新增 subtree / Add subtree
 * subtree add --prefix packages/my-lib --remote origin --branch main
 *
 * # 推送 subtree / Push subtree
 * subtree push --prefix packages/my-lib --remote origin --branch main
 *
 * # 拉取 subtree / Pull subtree
 * subtree pull --prefix packages/my-lib --remote origin --branch main
 *
 * # 分割 subtree / Split subtree
 * subtree split --prefix packages/my-lib --branch extracted
 * ```
 */

import yargs, { Argv } from 'yargs';
import { EnumSubtreeCmd, IOptionsCommon, IOptions, IOptionsRuntime, IOptionsSplit } from '../lib/types';
import { handleOptions, _cmd, unparseCmd } from '../lib/core';
import { consoleLogger as logger } from 'debug-color2/logger';
import console, { debug } from '@git-lazy/debug';
import unparse from 'yargs-unparser';
import { version } from '../package.json';
import { _cmdSplit, handleOptionsSplit, unparseCmdSplit } from '../lib/core/split';
import yesno from 'yesno';
import { hideBin } from 'yargs/helpers';

/**
 * 建立 yargs CLI 實例並設定全域選項
 *
 * 全域選項包含所有 subtree 命令共用的參數：
 * - prefix（-P）：子樹路徑（必填）
 * - remote：遠端倉庫名稱
 * - name：子樹名稱
 * - branch（-b）：分支名稱
 * - squash：是否合併提交
 * - cwd：工作目錄
 * - version（-v）：顯示版本
 * - help（-h）：顯示說明
 * - disableExec：僅顯示命令不執行
 */
let cli = yargs(hideBin(process.argv))
	/** 子樹路徑（必填），別名為 -P */
	.option('prefix', {
		alias: ['P'],
		string: true,
		demandOption: true,
	})
	/** 遠端倉庫名稱 */
	.option('remote', {
		string: true,
	})
	/** 子樹名稱（可用於推導 remote） */
	.option('name', {
		string: true,
	})
	/** 分支名稱，別名為 -b */
	.option('branch', {
		alias: ['b'],
		string: true,
	})
	/** 是否合併提交記錄 */
	.option('squash', {
		boolean: true,
	})
	/** 工作目錄（預設為當前目錄） */
	.option('cwd', {
		string: true,
		normalize: true,
		default: process.cwd(),
	})
	// /** 版本號碼旗標，別名為 -v / Version flag, alias -v */
	// .option('version', {
	// 	alias: ['v'],
	// 	boolean: true,
	// })
	/** 說明旗標，別名為 -h */
	.option('help', {
		alias: ['h'],
		boolean: true,
	})
	/** 僅顯示命令不實際執行 */
	.option('disableExec', {
		boolean: true,
	})
;

/**
 * 為每個 subtree 命令（add/pull/push/split）註冊 CLI 子命令
 */
cli = _setup_cmd(cli, EnumSubtreeCmd.add);
cli = _setup_cmd(cli, EnumSubtreeCmd.pull);
cli = _setup_cmd(cli, EnumSubtreeCmd.push);
cli = _setup_cmd(cli, EnumSubtreeCmd.split);

/**
 * 設定預設命令（當未指定子命令時執行）
 * 處理 --help 和 --version 旗標，或顯示說明訊息
 */
cli
	.strict(false)
	// .help()
	// .showHelpOnFail(true)
	// .version('v')
	// .demandCommand()
	.command('$0', '', ((yargs) => yargs) as any, async function (this: typeof cli, argv: any)
	{
		/**
		 * 若使用者請求說明，顯示完整幫助訊息
		 */
		if (argv.help || argv['h'])
		{
			this.showHelp('info')
			return;
		}
		/**
		 * 若使用者請求版本，顯示版本號碼
		 */
		else if (argv['version'] || argv['v'])
		{
			console.log(`${version}`)
			return;
		}

		debug.log(argv);

		this.showHelp()
	})
	.parseSync()
;

/**
 * 為指定的 subtree 命令設定 yargs 子命令
 *
 * 此函式負責：
 * 1. 設定命令別名（add 命令額外支援 clone 和 init）
 * 2. 為 split 命令添加特有選項（rejoin、ignoreJoins）
 * 3. 處理 help/version 旗標
 * 4. 呼叫 _builder 執行實際命令
 *
 * @param yargs - yargs 實例
 * @param cmd - subtree 命令類型
 * @returns 更新後的 yargs 實例
 */
function _setup_cmd<Y extends Argv>(yargs: Y, cmd: EnumSubtreeCmd): Y
{
	let aliases: string[] = [cmd];

	/**
	 * add 命令額外支援 clone 和 init 作為別名，
	 * 因為 git subtree add 語意上等同於初始化或克隆子樹
	 */
	if (cmd === EnumSubtreeCmd.add)
	{
		aliases = [cmd, 'clone', 'init'];
	}

	yargs
		.command(aliases, ``, ((yargs) =>
		{
			/**
			 * split 命令需要額外的選項：
			 * - rejoin: 繼續累積分割記錄
			 * - ignoreJoins: 忽略之前的分割記錄
			 */
			if (cmd === EnumSubtreeCmd.split)
			{
				yargs = yargs
					.option('rejoin', {
						boolean: true,
					})
					.option('ignoreJoins', {
						boolean: true,
					})
				;
			}

			return yargs
		}) as any, async function (this: typeof cli, argv: any)
		{
			/**
			 * 若請求說明，顯示該子命令的幫助訊息
			 */
			if (argv.help || argv['h'])
			{
				this.showHelp()
				return;
			}
			/**
			 * 若請求版本，顯示版本號碼
			 */
			else if (argv['version'] || argv['v'])
			{
				console.log(`${version}`)
				return;
			}

			return _builder(cmd, argv, this)
		})
	;

	return yargs
}

/**
 * 構建並執行 git subtree 命令
 *
 * 此函式是 CLI 命令執行的核心邏輯：
 * 1. 解析 CLI 參數並組裝選項物件
 * 2. 根據命令類型選擇對應的處理函式
 * 3. 生成完整的 git 命令字串
 * 4. 若啟用 disableExec 則僅顯示命令
 * 5. 否則執行命令（split 命令會額外進行安全確認）
 *
 * @param cmd - subtree 命令類型
 * @param yargs - yargs 實例
 */
async function _builder(cmd: EnumSubtreeCmd, argv: any, yargs: Argv)
{
	/**
	 * 解構 CLI 參數，分離已知參數和額外參數
	 */
	let { remote, branch, prefix, cwd, name, _, $0, disableExec, ...args_plus } = argv;

	/**
	 * 移除第一個位置參數（命令名稱本身）
	 */
	_ = _.slice(1);

	/**
	 * 非 split 命令：remote 可從 name 或位置參數推導
	 */
	if (cmd !== EnumSubtreeCmd.split)
	{
		// @ts-ignore
		remote = remote ?? name ?? _.shift();
	}

	/**
	 * branch 可從位置參數推導（若未明確指定）
	 */
	// @ts-ignore
	branch = branch ?? _.shift();

	/**
	 * 移除 CLI 內部使用的別名參數，避免傳遞到選項物件
	 */
	delete args_plus['P'];
	delete args_plus['h'];
	delete args_plus['v'];
	delete args_plus['b'];
	delete args_plus['disableExec'];
	delete args_plus['disable-exec'];

	/**
	 * 組裝完整的選項物件
	 */
	let options: IOptions = {
		...args_plus,

		cwd,

		remote,
		name,

		branch,

		prefix,
	}

	debug.log(options);

	let opts: IOptionsRuntime | IOptionsRuntime<IOptionsSplit>;
	let command: string;

	/**
	 * 根據命令類型選擇對應的處理函式和命令生成器
	 */
	if (cmd === EnumSubtreeCmd.split)
	{
		opts = handleOptionsSplit(options as IOptionsSplit)

		command = `git ${unparseCmdSplit(cmd, opts).join(' ')}`;
	}
	else
	{
		opts = handleOptions(options as IOptionsCommon)

		// @ts-ignore
		command = `git ${unparseCmd(cmd, opts).join(' ')}`;
	}

	/**
	 * 若啟用 disableExec，僅顯示命令字串而不執行
	 */
	if (argv.disableExec)
	{
		console.log(command)
	}
	else
	{
		logger.debug(`[GIT]`, opts.root);
		logger.debug(`[CWD]`, opts.cwd);
		logger.debug(command);

		/**
		 * split 命令需要額外的安全確認：
		 * - 若未指定 branch，詢問使用者是否繼續
		 * - 若 branch 為 'master'，再次確認以避免誤操作
		 */
		if (cmd === EnumSubtreeCmd.split)
		{
			if (!opts.branch)
			{
				const ok = await yesno({
					question: 'Are you sure you want to continue with no branch?',
				});

				if (!ok)
				{
					return yargs.exit(1, new Error(`user cancel`))
				}
			}
			else if (opts.branch === 'master')
			{
				const ok = await yesno({
					question: `Are you sure you want to continue with branch => ${opts.branch}?`,
				});

				if (!ok)
				{
					return yargs.exit(1, new Error(`user cancel`))
				}
			}

			_cmdSplit(cmd, opts as IOptionsRuntime<IOptionsSplit>)
		}
		else
		{
			_cmd(cmd, opts as IOptionsRuntime)
		}
	}
}
