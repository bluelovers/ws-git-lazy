import { SpawnSyncReturns } from 'cross-spawn-extra';
import { crlf } from 'crlf-normalize';
import { stripAnsiValue } from '@lazy-spawn/strip-ansi';
import { ITSValueOrArray } from 'ts-type/lib/type/base';

export function crossSpawnOutput(buf: SpawnSyncReturns["output"] | ITSValueOrArray<Buffer | string>, options: {
	clearEol?: boolean,
	stripAnsi?: boolean,
} = {
	clearEol: true,
}): string
{
	let output = '';

	/**
	 * 輸入可能是分塊陣列或單一 Buffer/字串；
	 * 分塊先過濾空白塊，再逐塊轉字串並以換行連接
	 */
	if (!Buffer.isBuffer(buf) && Array.isArray(buf))
	{
		output = buf
			.filter(function (b)
			{
				return !(!b || !b.length)
			})
			.map(function (b)
			{
				return b.toString();
			})
			.join("\n")
	}
	else
	{
		output = (buf || '').toString();
	}

	if (options.stripAnsi)
	{
		output = stripAnsiValue(output);
	}

	output = crlf(output);

	/**
	 * 移除輸出結尾的連續換行；
	 * 僅在明確傳入 clearEol: false 時關閉，未傳或 undefined 皆視為啟用
	 */
	if (options.clearEol || options.clearEol == null)
	{
		output = output.replace(/\n+$/g, '');
	}

	return output;
}

export default crossSpawnOutput
