import { ITSAndStringLiteral } from 'ts-type/lib/helper/string';

/** rebase todo 列的型別：註解列 (Comment) 與指令列 (Command) */
export const enum EnumRebaseLineType
{
	COMMENT,
	COMMAND,
}

/** git rebase -i todo 支援的指令 (Command) 集合 */
export const enum EnumRebaseCommands
{
	/**
	 * cherry-pick 這個 patch
	 */
	pick = 'pick',
	/**
	 * cherry-pick 這個 patch，並會在執行到這個步驟的時候，會停下來讓你修改提交訊息
	 */
	reword = 'reword',
	/**
	 * cherry-pick 這個 patch，並會在執行到這個步驟的時候，會停下來讓你修改提內容可以在這個時候 git add/rm 檔案
	 */
	edit = 'edit',
	/**
	 * cherry-pick 這個 patch，但是會和前一個 patch 合併在一起
	 */
	squash = 'squash',
	/**
	 * cherry-pick 這個 patch，會和前一個 patch 合併在一起，但是會捨棄這個 patch 的提交訊息
	 */
	fixup = 'fixup',
	/**
	 * cherry-pick 這個 patch，並且執行一個 shell script
	 */
	exec = 'exec',
}

/** 指令列 (Command Line)：由 raw 解析出的指令、目標 commit hash 與訊息 */
export interface IRebaseCommandLine<CMD extends EnumRebaseCommands = EnumRebaseCommands>
{
	raw: string;
	cmd: CMD;
	hash: string;
	message: string;
	type: EnumRebaseLineType.COMMAND;
}

/** 註解列 (Comment)：以 # 開頭或空白的行，僅保留原始字串 */
export interface IRebaseCommentLine
{
	type: EnumRebaseLineType.COMMENT;
	raw: string;
}

/** rebase todo 的任意一列 */
export type IRebaseLine = IRebaseCommandLine | IRebaseCommentLine;

/**
 * 以指令字串查表取得對應的 EnumRebaseCommands 成員
 *
 * @param cmd - 指令字串（如 pick）
 * @returns 對應的成員值；查無對應時回傳 undefined
 */
export function toRebaseCommand(cmd: ITSAndStringLiteral<EnumRebaseCommands>): EnumRebaseCommands
{
	// @ts-ignore
	return EnumRebaseCommands[cmd]
}
