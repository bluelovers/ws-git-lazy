import { LineByLine } from '@lazy-node/readlines';
import { EnumRebaseCommands, EnumRebaseLineType, IRebaseCommandLine, IRebaseCommentLine } from './types';
import { isRebaseCommentLineString, re } from './filter';
import { assertRebaseCommand } from './assert';
import { ITSValueOrArray } from 'ts-type/lib/type/base';

export * from './types';
export * from './filter';
export * from './assert';

/**
 * 解析單一指令列 (Command Line) 為指令、hash 與訊息
 *
 * @param raw - 原始指令列字串（如 `pick 1a2b3c4 message`）
 * @throws RangeError 指令不在 EnumRebaseCommands 支援清單內
 */
export function parseRebaseCommandLine(raw: string)
{
	/** 依正規表示式 (Regex) 取出指令、hash 與訊息三段 */
	const m = re.exec(raw);

	const [, cmd, hash, message] = m;

	/** 指令不合法時立即拋錯 */
	assertRebaseCommand(cmd);

	return {
		raw,
		cmd: cmd as EnumRebaseCommands,
		hash,
		message,
	}
}

/**
 * 解析單一列：依內容分派為註解列 (Comment) 或指令列 (Command)
 *
 * @param raw - 原始列字串
 * @returns 帶 type 標記的解析結果
 */
export function parseRebaseLine(raw: string)
{
	/** 註解列僅保留原始字串，不進入指令解析 */
	if (isRebaseCommentLineString(raw))
	{
		return <IRebaseCommentLine>{
			type: EnumRebaseLineType.COMMENT as const,
			raw,
		}
	}

	return <IRebaseCommandLine>{
		type: EnumRebaseLineType.COMMAND as const,
		...parseRebaseCommandLine(raw),
	}
}

/**
 * 以逐行讀取 (Line By Line) 解析 rebase todo 緩衝區，回傳生成器 (Generator)
 *
 * @param context - todo 內容字串或 Uint8Array
 */
export function generatorParseRebaseTodoFromBuffer(context: string | Uint8Array)
{
	const liner = new LineByLine(context as Buffer);

	return generatorParseRebaseTodoFromIterable(liner.generator())
}

/**
 * 逐列解析 iterable 來源的 rebase todo，yield 每列的解析結果
 *
 * @param iterator - 列字串或 Uint8Array 的 iterable
 */
export function* generatorParseRebaseTodoFromIterable(iterator: Iterable<Uint8Array> | Iterable<string>)
{
	for (let line of
		iterator)
	{
		yield parseRebaseLine(line.toString())
	}
}

/**
 * 陣列來源版本：逐列解析 rebase todo 陣列
 *
 * @param lines - 列字串或 Uint8Array 陣列
 * @throws TypeError 輸入非陣列
 */
export function generatorParseRebaseTodoFromArray(lines: string[] | Uint8Array[])
{
	/** 非陣列輸入直接拒絕，避免誤將其他來源傳入陣列路徑 */
	if (!Array.isArray(lines))
	{
		throw new TypeError(`lines must be an array`)
	}

	return generatorParseRebaseTodoFromIterable(lines)
}

/**
 * 解析 rebase todo 全文為列陣列
 *
 * @param context - todo 內容：字串/緩衝區，或列陣列
 * @returns 依序解析的列 (Line) 陣列
 */
export function parseRebaseTodo(context: ITSValueOrArray<string> | ITSValueOrArray<Uint8Array>)
{
	/**
	 * 陣列輸入走陣列生成器，
	 * 字串/緩衝輸入走逐行讀取 (Line By Line) 路徑
	 */
	return [
		...(Array.isArray(context)
			? generatorParseRebaseTodoFromArray
			: generatorParseRebaseTodoFromBuffer)(context as any),
	]
}

export default parseRebaseTodo
