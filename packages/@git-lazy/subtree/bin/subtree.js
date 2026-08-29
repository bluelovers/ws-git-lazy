#!/usr/bin/env node
"use strict";
/**
 * Git Subtree CLI 工具
 * Git Subtree CLI tool
 *
 * 提供命令列介面來執行 git subtree 操作，
 * 支援 add/push/pull/split 四種命令
 *
 * Provides command-line interface to execute git subtree operations,
 * supporting add/push/pull/split four commands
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
Object.defineProperty(exports, "__esModule", { value: true });
const tslib_1 = require("tslib");
const yargs_1 = tslib_1.__importDefault(require("yargs"));
const types_1 = require("../lib/types");
const core_1 = require("../lib/core");
const logger_1 = require("debug-color2/logger");
const debug_1 = tslib_1.__importStar(require("@git-lazy/debug"));
const package_json_1 = require("../package.json");
const split_1 = require("../lib/core/split");
const yesno_1 = tslib_1.__importDefault(require("yesno"));
const helpers_1 = require("yargs/helpers");
/**
 * 建立 yargs CLI 實例並設定全域選項
 * Create yargs CLI instance and set global options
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
 *
 * Global options include parameters shared by all subtree commands:
 * - prefix (-P): Subtree path (required)
 * - remote: Remote repository name
 * - name: Subtree name
 * - branch (-b): Branch name
 * - squash: Whether to squash commits
 * - cwd: Working directory
 * - version (-v): Show version
 * - help (-h): Show help
 * - disableExec: Show command only without execution
 */
let cli = (0, yargs_1.default)((0, helpers_1.hideBin)(process.argv))
    /** 子樹路徑（必填），別名為 -P / Subtree path (required), alias -P */
    .option('prefix', {
    alias: ['P'],
    string: true,
    demandOption: true,
})
    /** 遠端倉庫名稱 / Remote repository name */
    .option('remote', {
    string: true,
})
    /** 子樹名稱（可用於推導 remote）/ Subtree name (can be used to derive remote) */
    .option('name', {
    string: true,
})
    /** 分支名稱，別名為 -b / Branch name, alias -b */
    .option('branch', {
    alias: ['b'],
    string: true,
})
    /** 是否合併提交記錄 / Whether to squash commit history */
    .option('squash', {
    boolean: true,
})
    /** 工作目錄（預設為當前目錄）/ Working directory (defaults to current directory) */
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
    /** 說明旗標，別名為 -h / Help flag, alias -h */
    .option('help', {
    alias: ['h'],
    boolean: true,
})
    /** 僅顯示命令不實際執行 / Show command only without actual execution */
    .option('disableExec', {
    boolean: true,
});
/**
 * 為每個 subtree 命令（add/pull/push/split）註冊 CLI 子命令
 * Register CLI subcommands for each subtree command (add/pull/push/split)
 */
cli = _setup_cmd(cli, types_1.EnumSubtreeCmd.add);
cli = _setup_cmd(cli, types_1.EnumSubtreeCmd.pull);
cli = _setup_cmd(cli, types_1.EnumSubtreeCmd.push);
cli = _setup_cmd(cli, types_1.EnumSubtreeCmd.split);
/**
 * 設定預設命令（當未指定子命令時執行）
 * 處理 --help 和 --version 旗標，或顯示說明訊息
 *
 * Set default command (executed when no subcommand is specified)
 * Handles --help and --version flags, or shows help message
 */
cli
    .strict(false)
    // .help()
    // .showHelpOnFail(true)
    // .version('v')
    // .demandCommand()
    .command('$0', '', ((yargs) => yargs), async function (argv) {
    /**
     * 若使用者請求說明，顯示完整幫助訊息
     * If user requests help, show full help message
     */
    if (argv.help || argv['h']) {
        this.showHelp('info');
        return;
    }
    /**
     * 若使用者請求版本，顯示版本號碼
     * If user requests version, show version number
     */
    else if (argv['version'] || argv['v']) {
        debug_1.default.log(`${package_json_1.version}`);
        return;
    }
    debug_1.debug.log(argv);
    this.showHelp();
})
    .parseSync();
/**
 * 為指定的 subtree 命令設定 yargs 子命令
 * Setup yargs subcommand for the specified subtree command
 *
 * 此函式負責：
 * 1. 設定命令別名（add 命令額外支援 clone 和 init）
 * 2. 為 split 命令添加特有選項（rejoin、ignoreJoins）
 * 3. 處理 help/version 旗標
 * 4. 呼叫 _builder 執行實際命令
 *
 * This function is responsible for:
 * 1. Setting command aliases (add command additionally supports clone and init)
 * 2. Adding split-specific options (rejoin, ignoreJoins)
 * 3. Handling help/version flags
 * 4. Calling _builder to execute actual command
 *
 * @param yargs - yargs 實例 / yargs instance
 * @param cmd - subtree 命令類型 / Subtree command type
 * @returns 更新後的 yargs 實例 / Updated yargs instance
 */
function _setup_cmd(yargs, cmd) {
    let aliases = [cmd];
    /**
     * add 命令額外支援 clone 和 init 作為別名
     * 因為 git subtree add 語意上等同於初始化或克隆子樹
     *
     * add command additionally supports clone and init as aliases
     * because git subtree add is semantically equivalent to initializing or cloning a subtree
     */
    if (cmd === types_1.EnumSubtreeCmd.add) {
        aliases = [cmd, 'clone', 'init'];
    }
    yargs
        .command(aliases, ``, ((yargs) => {
        /**
         * split 命令需要額外的選項：
         * - rejoin: 繼續累積分割記錄
         * - ignoreJoins: 忽略之前的分割記錄
         *
         * split command needs additional options:
         * - rejoin: Continue accumulating split records
         * - ignoreJoins: Ignore previous split records
         */
        if (cmd === types_1.EnumSubtreeCmd.split) {
            yargs = yargs
                .option('rejoin', {
                boolean: true,
            })
                .option('ignoreJoins', {
                boolean: true,
            });
        }
        return yargs;
    }), async function (argv) {
        /**
         * 若請求說明，顯示該子命令的幫助訊息
         * If help requested, show help message for this subcommand
         */
        if (argv.help || argv['h']) {
            this.showHelp();
            return;
        }
        /**
         * 若請求版本，顯示版本號碼
         * If version requested, show version number
         */
        else if (argv['version'] || argv['v']) {
            debug_1.default.log(`${package_json_1.version}`);
            return;
        }
        return _builder(cmd, argv, this);
    });
    return yargs;
}
/**
 * 構建並執行 git subtree 命令
 * Build and execute git subtree command
 *
 * 此函式是 CLI 命令執行的核心邏輯：
 * 1. 解析 CLI 參數並組裝選項物件
 * 2. 根據命令類型選擇對應的處理函式
 * 3. 生成完整的 git 命令字串
 * 4. 若啟用 disableExec 則僅顯示命令
 * 5. 否則執行命令（split 命令會額外進行安全確認）
 *
 * This function is the core logic for CLI command execution:
 * 1. Parse CLI arguments and assemble options object
 * 2. Select corresponding handler function based on command type
 * 3. Generate complete git command string
 * 4. If disableExec enabled, show command only
 * 5. Otherwise execute command (split command additionally performs safety confirmation)
 *
 * @param cmd - subtree 命令類型 / Subtree command type
 * @param yargs - yargs 實例 / yargs instance
 */
async function _builder(cmd, argv, yargs) {
    var _a;
    /**
     * 解構 CLI 參數，分離已知參數和額外參數
     * Destructure CLI arguments, separating known arguments and extra arguments
     */
    let { remote, branch, prefix, cwd, name, _, $0, disableExec, ...args_plus } = argv;
    /**
     * 移除第一個位置參數（命令名稱本身）
     * Remove the first positional argument (the command name itself)
     */
    _ = _.slice(1);
    /**
     * 非 split 命令：remote 可從 name 或位置參數推導
     * Non-split commands: remote can be derived from name or positional argument
     */
    if (cmd !== types_1.EnumSubtreeCmd.split) {
        // @ts-ignore
        remote = (_a = remote !== null && remote !== void 0 ? remote : name) !== null && _a !== void 0 ? _a : _.shift();
    }
    /**
     * branch 可從位置參數推導（若未明確指定）
     * branch can be derived from positional argument (if not explicitly specified)
     */
    // @ts-ignore
    branch = branch !== null && branch !== void 0 ? branch : _.shift();
    /**
     * 移除 CLI 內部使用的別名參數，避免傳遞到選項物件
     * Remove CLI internal alias parameters to avoid passing to options object
     */
    delete args_plus['P'];
    delete args_plus['h'];
    delete args_plus['v'];
    delete args_plus['b'];
    delete args_plus['disableExec'];
    delete args_plus['disable-exec'];
    /**
     * 組裝完整的選項物件
     * Assemble complete options object
     */
    let options = {
        ...args_plus,
        cwd,
        remote,
        name,
        branch,
        prefix,
    };
    debug_1.debug.log(options);
    let opts;
    let command;
    /**
     * 根據命令類型選擇對應的處理函式和命令生成器
     * Select corresponding handler and command builder based on command type
     */
    if (cmd === types_1.EnumSubtreeCmd.split) {
        opts = (0, split_1.handleOptionsSplit)(options);
        command = `git ${(0, split_1.unparseCmdSplit)(cmd, opts).join(' ')}`;
    }
    else {
        opts = (0, core_1.handleOptions)(options);
        // @ts-ignore
        command = `git ${(0, core_1.unparseCmd)(cmd, opts).join(' ')}`;
    }
    /**
     * 若啟用 disableExec，僅顯示命令字串而不執行
     * If disableExec enabled, show command string only without execution
     */
    if (argv.disableExec) {
        debug_1.default.log(command);
    }
    else {
        logger_1.consoleLogger.debug(`[GIT]`, opts.root);
        logger_1.consoleLogger.debug(`[CWD]`, opts.cwd);
        logger_1.consoleLogger.debug(command);
        /**
         * split 命令需要額外的安全確認：
         * - 若未指定 branch，詢問使用者是否繼續
         * - 若 branch 為 'master'，再次確認以避免誤操作
         *
         * split command needs additional safety confirmation:
         * - If branch not specified, ask user if they want to continue
         * - If branch is 'master', confirm again to avoid accidental operation
         */
        if (cmd === types_1.EnumSubtreeCmd.split) {
            if (!opts.branch) {
                const ok = await (0, yesno_1.default)({
                    question: 'Are you sure you want to continue with no branch?',
                });
                if (!ok) {
                    return yargs.exit(1, new Error(`user cancel`));
                }
            }
            else if (opts.branch === 'master') {
                const ok = await (0, yesno_1.default)({
                    question: `Are you sure you want to continue with branch => ${opts.branch}?`,
                });
                if (!ok) {
                    return yargs.exit(1, new Error(`user cancel`));
                }
            }
            (0, split_1._cmdSplit)(cmd, opts);
        }
        else {
            (0, core_1._cmd)(cmd, opts);
        }
    }
}
//# sourceMappingURL=subtree.js.map