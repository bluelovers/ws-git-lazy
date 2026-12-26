import { existsSync } from 'fs';
import {
	defaultOptions,
	EnumGitDateFormat,
	fields,
	IOptions, IOptionsGitFlogs, IOptionsGitWithValue, IOptionsGitFlogsExtra,
	IParseCommit,
	IReturnCommits,
	IRuntime,
	IFieldsArray,
	ICommands, notOptFields, delimiter,
	defaultFields,
} from './lib/type';
import {
	addOptional,
	debug,
	IAsyncCallback,
	parseCommits,
	parseCommitsStdout,
	handleOptions,
	buildCommands,
	createError,
	createRuntime,
} from './lib/util';
import Bluebird from 'bluebird';
import extend from 'lodash.assign';
import { crossSpawnGitSync, crossSpawnGitAsync } from '@git-lazy/spawn';

export { EnumGitDateFormat, IReturnCommits, IParseCommit, IFieldsArray, defaultFields, defaultOptions }
export {
	IOptions,
	IOptionsGitFlogs,
	IOptionsGitWithValue,
	IOptionsGitFlogsExtra,
	IRuntime,
}

/**
 * 執行 git log 並回傳解析後的 commit 列表
 *
 * 未提供 callback 時同步執行；提供 callback 時以 Promise 執行，
 * 結果會先行通知 callback 再續傳
 *
 * @param options - git log 選項
 * @param cb - 可選的非同步回呼 (Async Callback)，第三參數接收除錯用執行期變數 (Runtime)
 */
export function gitlog(options: IOptions): IParseCommit[]
export function gitlog(options: IOptions, cb?: null): IParseCommit[]
export function gitlog(options: IOptions, cb: IAsyncCallback): Bluebird<IParseCommit[]>
export function gitlog(options: IOptions, cb?: IAsyncCallback): IParseCommit[] | Bluebird<IParseCommit[]>
export function gitlog(options: IOptions, cb?: IAsyncCallback): IParseCommit[] | Bluebird<IParseCommit[]>
{
	options = handleOptions(options);
	let cmdResult = buildCommands(options);

	if (!cb)
	{
		const child = crossSpawnGitSync(cmdResult.bin, cmdResult.commands, options.execOptions as any);

		/** 於執行 git 前呼叫 options 的 runtime hook，同步 (Sync) 模式亦可藉此取得除錯脈絡 */
		options.fnHandleRuntime?.(createRuntime(cmdResult, child));

		/** 未提供 callback：同步執行並直接回傳解析結果 */
		return parseCommitsStdout(options, child.stdout as any)
	}

	return crossSpawnGitAsync(cmdResult.bin, cmdResult.commands, options.execOptions as any)
		.then(function (child)
		{
			let { stdout, stderr, error } = child;

			const runtime = createRuntime(cmdResult, child);

			/** 於執行 git 前呼叫 options 的 runtime hook，同步 (Sync) 模式亦可藉此取得除錯脈絡 */
			options.fnHandleRuntime?.(runtime);

			let commits = parseCommitsStdout(options, stdout as any);

			let err = stderr && stderr.toString() || error || null;

			/**
			 * 存在 stderr 或執行錯誤時 reject 原始錯誤；
			 * callback 會收到掛有執行脈絡（bin / commands / child / commits）的錯誤物件、
			 * 已解析結果與執行期變數 (Runtime)
			 */
			if (err)
			{
				let e = createError(err, {
					...cmdResult,
					child,
					commits,
				});

				return Bluebird.reject(err)
					.tapCatch(function ()
					{
						return cb(e, commits, runtime)
					})
					;
			}
			else
			{
				/** 無錯誤時以解析結果 resolve，callback 於此先行收到通知並取得執行期變數 (Runtime) */
				return Bluebird.resolve(commits)
					.tap(function ()
					{
						return cb(null, commits, runtime)
					})
			}
		})
		;
}

/**
	 * 強制以同步 (Sync) 模式執行，直接回傳解析結果
	 */
export function sync(options: IOptions)
{
	return gitlog(options);
}

export { sync as gitlogSync }

/**
 * callback 模式亦可 `await`；注意 callback 模式下回傳值不可更動
 */
export function asyncCallback(options: IOptions, cb: IAsyncCallback)
{
	if (typeof cb !== 'function')
	{
		throw new TypeError(`expected cb as function`);
	}

	// @ts-ignore
	return gitlog(options, cb);
}

export { asyncCallback as gitlogAsyncCallback }

/**
 * 空 callback：僅用於讓 gitlog 走入 Promise 分支
 */
function dummy() { }

/**
 * 非同步 Promise 模式：以 Promise 回傳解析結果
 */
export function async(options: IOptions, cb?: IAsyncCallback)
{
	return gitlog(options, cb ?? dummy);

	/*
	return new Bluebird<IReturnCommits>(function (resolve, reject)
	{
		gitlog(options, function (error, commits)
		{
			if (error)
			{
				reject(error)
			}
			else
			{
				resolve(commits)
			}
		})
	});
	*/
}

export { async as gitlogAsync }

export default gitlog
