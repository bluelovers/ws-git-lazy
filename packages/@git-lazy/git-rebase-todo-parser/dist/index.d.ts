import { ITSAndStringLiteral } from 'ts-type/lib/helper/string';
import { ITSValueOrArray } from 'ts-type/lib/type/base';

/** rebase todo 列的型別：註解列 (Comment) 與指令列 (Command) */
export declare const enum EnumRebaseLineType {
	COMMENT = 0,
	COMMAND = 1
}
/** git rebase -i todo 支援的指令 (Command) 集合 */
export declare const enum EnumRebaseCommands {
	/**
	 * cherry-pick 這個 patch
	 */
	pick = "pick",
	/**
	 * cherry-pick 這個 patch，並會在執行到這個步驟的時候，會停下來讓你修改提交訊息
	 */
	reword = "reword",
	/**
	 * cherry-pick 這個 patch，並會在執行到這個步驟的時候，會停下來讓你修改提內容可以在這個時候 git add/rm 檔案
	 */
	edit = "edit",
	/**
	 * cherry-pick 這個 patch，但是會和前一個 patch 合併在一起
	 */
	squash = "squash",
	/**
	 * cherry-pick 這個 patch，會和前一個 patch 合併在一起，但是會捨棄這個 patch 的提交訊息
	 */
	fixup = "fixup",
	/**
	 * cherry-pick 這個 patch，並且執行一個 shell script
	 */
	exec = "exec"
}
/** 指令列 (Command Line)：由 raw 解析出的指令、目標 commit hash 與訊息 */
export interface IRebaseCommandLine<CMD extends EnumRebaseCommands = EnumRebaseCommands> {
	raw: string;
	cmd: CMD;
	hash: string;
	message: string;
	type: EnumRebaseLineType.COMMAND;
}
/** 註解列 (Comment)：以 # 開頭或空白的行，僅保留原始字串 */
export interface IRebaseCommentLine {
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
export declare function toRebaseCommand(cmd: ITSAndStringLiteral<EnumRebaseCommands>): EnumRebaseCommands;
/** 指令列 (Command Line) 解析用正規表示式 (Regex)：依序為指令、hash 與訊息三段 */
export declare const re: RegExp;
/** 判斷字串是否為註解列 (Comment)：空白行或以 # 開頭 */
export declare function isRebaseCommentLineString(line: string): boolean;
/** 型別守衛 (Type Guard)：判斷列是否為註解列 (Comment) */
export declare function isRebaseCommentLine(line: IRebaseLine): line is IRebaseCommentLine;
/** 型別守衛 (Type Guard)：判斷列是否為指令列 (Command) */
export declare function isRebaseCommandLine(line: IRebaseLine): line is IRebaseCommandLine;
/**
 * 依列型別過濾 rebase todo 清單
 *
 * @param lines - 已解析的 rebase 列清單
 * @param type - 要保留的列型別
 * @returns 僅含指定型別的列清單
 */
export declare function filterRebaseListByType(lines: IRebaseLine[], type: ITSAndStringLiteral<EnumRebaseLineType.COMMAND>): IRebaseCommandLine[];
export declare function filterRebaseListByType(lines: IRebaseLine[], type: ITSAndStringLiteral<EnumRebaseLineType.COMMENT>): IRebaseCommentLine[];
export declare function filterRebaseListByType(lines: IRebaseLine[], type: ITSAndStringLiteral<EnumRebaseLineType>): IRebaseCommandLine[] | IRebaseCommentLine[];
/** 判斷字串是否為合法的 rebase 指令 (Command)，作為型別守衛 (Type Guard) */
export declare function validRebaseCommand(cmd: ITSAndStringLiteral<EnumRebaseCommands>): cmd is EnumRebaseCommands;
/**
 * 斷言字串為合法的 rebase 指令 (Command)
 *
 * @throws RangeError 指令不在 EnumRebaseCommands 支援清單內
 */
export declare function assertRebaseCommand(cmd: ITSAndStringLiteral<EnumRebaseCommands>): asserts cmd is EnumRebaseCommands;
/**
 * 解析單一指令列 (Command Line) 為指令、hash 與訊息
 *
 * @param raw - 原始指令列字串（如 `pick 1a2b3c4 message`）
 * @throws RangeError 指令不在 EnumRebaseCommands 支援清單內
 */
export declare function parseRebaseCommandLine(raw: string): {
	raw: string;
	cmd: EnumRebaseCommands;
	hash: string;
	message: string;
};
/**
 * 解析單一列：依內容分派為註解列 (Comment) 或指令列 (Command)
 *
 * @param raw - 原始列字串
 * @returns 帶 type 標記的解析結果
 */
export declare function parseRebaseLine(raw: string): IRebaseCommentLine | IRebaseCommandLine<EnumRebaseCommands>;
/**
 * 以逐行讀取 (Line By Line) 解析 rebase todo 緩衝區，回傳生成器 (Generator)
 *
 * @param context - todo 內容字串或 Uint8Array
 */
export declare function generatorParseRebaseTodoFromBuffer(context: string | Uint8Array): Generator<IRebaseCommentLine | IRebaseCommandLine<EnumRebaseCommands>, void, unknown>;
/**
 * 逐列解析 iterable 來源的 rebase todo，yield 每列的解析結果
 *
 * @param iterator - 列字串或 Uint8Array 的 iterable
 */
export declare function generatorParseRebaseTodoFromIterable(iterator: Iterable<Uint8Array> | Iterable<string>): Generator<IRebaseCommentLine | IRebaseCommandLine<EnumRebaseCommands>, void, unknown>;
/**
 * 陣列來源版本：逐列解析 rebase todo 陣列
 *
 * @param lines - 列字串或 Uint8Array 陣列
 * @throws TypeError 輸入非陣列
 */
export declare function generatorParseRebaseTodoFromArray(lines: string[] | Uint8Array[]): Generator<IRebaseCommentLine | IRebaseCommandLine<EnumRebaseCommands>, void, unknown>;
/**
 * 解析 rebase todo 全文為列陣列
 *
 * @param context - todo 內容：字串/緩衝區，或列陣列
 * @returns 依序解析的列 (Line) 陣列
 */
export declare function parseRebaseTodo(context: ITSValueOrArray<string> | ITSValueOrArray<Uint8Array>): (IRebaseCommentLine | IRebaseCommandLine<EnumRebaseCommands>)[];

export {
	parseRebaseTodo as default,
};

export {};
