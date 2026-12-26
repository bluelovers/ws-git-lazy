import { ITSAndStringLiteral } from 'ts-type/lib/helper/string';
import { EnumRebaseCommands, toRebaseCommand } from './types';

/** 判斷字串是否為合法的 rebase 指令 (Command)，作為型別守衛 (Type Guard) */
export function validRebaseCommand(cmd: ITSAndStringLiteral<EnumRebaseCommands>): cmd is EnumRebaseCommands
{
	return toRebaseCommand(cmd)?.length > 0
}

/**
 * 斷言字串為合法的 rebase 指令 (Command)
 *
 * @throws RangeError 指令不在 EnumRebaseCommands 支援清單內
 */
export function assertRebaseCommand(cmd: ITSAndStringLiteral<EnumRebaseCommands>): asserts cmd is EnumRebaseCommands
{
	/** 指令不合法時立即拋錯，避免後續以無效指令執行 rebase */
	if (!validRebaseCommand(cmd))
	{
		throw new RangeError(`${cmd} is not valid rebase command`)
	}
}
