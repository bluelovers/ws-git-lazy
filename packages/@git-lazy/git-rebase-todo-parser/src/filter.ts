import { EnumRebaseLineType, IRebaseCommandLine, IRebaseCommentLine, IRebaseLine } from './types';
import { ITSAndStringLiteral } from 'ts-type/lib/helper/string';

/** 指令列 (Command Line) 解析用正規表示式 (Regex)：依序為指令、hash 與訊息三段 */
export const re = /^(\w+)\s(\w+)\s(.*)$/;

/** 判斷字串是否為註解列 (Comment)：空白行或以 # 開頭 */
export function isRebaseCommentLineString(line: string)
{
	return /^(?:\s*)(?:#.*)?$/.test(line)
}

/** 型別守衛 (Type Guard)：判斷列是否為註解列 (Comment) */
export function isRebaseCommentLine(line: IRebaseLine): line is IRebaseCommentLine
{
	return line.type === EnumRebaseLineType.COMMENT
}

/** 型別守衛 (Type Guard)：判斷列是否為指令列 (Command) */
export function isRebaseCommandLine(line: IRebaseLine): line is IRebaseCommandLine
{
	return line.type === EnumRebaseLineType.COMMAND
}

/**
 * 依列型別過濾 rebase todo 清單
 *
 * @param lines - 已解析的 rebase 列清單
 * @param type - 要保留的列型別
 * @returns 僅含指定型別的列清單
 */
export function filterRebaseListByType(lines: IRebaseLine[],
	type: ITSAndStringLiteral<EnumRebaseLineType.COMMAND>,
): IRebaseCommandLine[]
export function filterRebaseListByType(lines: IRebaseLine[],
	type: ITSAndStringLiteral<EnumRebaseLineType.COMMENT>,
): IRebaseCommentLine[]
export function filterRebaseListByType(lines: IRebaseLine[],
	type: ITSAndStringLiteral<EnumRebaseLineType>,
): IRebaseCommandLine[] | IRebaseCommentLine[]
export function filterRebaseListByType(lines: IRebaseLine[], type: ITSAndStringLiteral<EnumRebaseLineType>)
{
	// @ts-ignore
	return lines.filter(line => line.type === type)
}
