/// <reference types="node" />
import { async as spawnAsync, sync as spawnSync } from 'cross-spawn-extra';

export function _gitVersion()
{
	let gitVer = '1.0.0';

	try
	{
		const cp = spawnSync('git', ['--version']);
		let output = cp.stdout.toString().trim();

		console.log(output);

		/** Slice version number from returned string */
		let _gitVer = output.split('git version')[1].trim();

		/** Only care about major/minor/build, any more and semver will error */
		// _gitVer = gitVer.split('.').slice(0, 3).join('.');

		if (_gitVer?.length)
		{
			gitVer = _gitVer;
		}
	}
	catch (e)
	{

	}

	return gitVer;
}
