'use strict';

import { crossSpawnGitSync } from '@git-lazy/spawn';

const defaultMsg = 'Test commit';

export { defaultMsg }

/** 輸入為空或僅含空白字元時回退為預設訊息，避免產生空的 `-m` 參數 */
function makeDefault(str: string, options?: IOptionsGitDummyCommit)
{
	return !str
		?.replace(/^\s+|\s+$/g, '')
		?.length
		? (options?.defaultMsg ?? defaultMsg)
		: str
		;
}

export interface IOptionsGitDummyCommit
{
	cwd?: string,
	defaultMsg?: string,
	silent?: boolean,
	msg?: string | string[],
}

/**
 * 建立不含任何檔案變更的 dummy commit：`--allow-empty` 允許空白提交，
 * `--no-gpg-sign` 略過簽章以避免交互式詢問阻塞
 */
export function gitDummyCommit(msg?: string | string[] | IOptionsGitDummyCommit, options?: IOptionsGitDummyCommit)
{
	let args: string[] = [];

	/**
	 * 第一個參數傳入選項物件時，視為 options 並改由其中讀取 msg
	 */
	if (typeof msg === 'object' && !Array.isArray(msg))
	{
		options = msg;
		msg = options.msg;
	}

	if (Array.isArray(msg))
	{
		if (msg.length > 0)
		{
			args = msg
				.map(m => makeDefault(m, options))
				.reduce((messages, m) => {
					messages.push('-m')
					messages.push(m)
					return messages
				}, args)
			;
		}
		else
		{
			args = ['-m', defaultMsg];
		}
	}
	else
	{
		args = ['-m', makeDefault(msg, options)];
	}

	const cwd = options?.cwd ?? process.cwd();

	return crossSpawnGitSync('git', [
		'commit',
		...args,
		'--allow-empty',
		'--no-gpg-sign'
	], {
		cwd,
		stdio: options?.silent === false ? 'inherit' : void 0
	});
}

export default gitDummyCommit;
