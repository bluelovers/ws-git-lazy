import { join } from 'path';
import { remove, pathExists, mkdir, pathExistsSync } from 'fs-extra';
import shell from 'shelljs';
import crossSpawnGitAsync, { crossSpawnGitSync } from '@git-lazy/spawn';

(async () => {

	let dir = 'tmp9';

	shell.cd(__dirname);
	shell.rm('-rf', dir);
	shell.mkdir(dir);
	shell.cd(dir);
	shell.exec('git init');
	shell.rm('-rf', '.git');
	shell.cd(__dirname);
	shell.rm('-rf', dir);

	console.log(`shelljs`, !pathExistsSync(join(__dirname, dir)))
})()
	.catch(e => console.error(`shelljs`, e))
;

let dir = join(__dirname, 'tmp10');

removeDir(dir)
	.then(async () => {
		await mkdir(dir)

		await crossSpawnGitAsync('git', [
			'init',
		], {
			cwd: dir,
			stdio: 'inherit',
		})

		await removeDir(join(dir, '.git'))

		console.log(`fs-extra`, await removeDir(dir))

		if (await pathExists(join(dir, '.git')))
		{
			return Promise.reject(false)
		}
	})
	.catch(e => console.error(`fs-extra`, e))
;

function removeDir(target: string)
{
	/**
	 * 移除失敗但目錄已不存在（先前已被刪除）時視為成功，
	 * 僅在目錄實際仍存在時才回報錯誤
	 */
	return remove(target)
		.catch(async (err) => {
			if (await pathExists(target))
			{
				return Promise.reject(err)
			}
		})
		.then(r => {
			return pathExists(target).then(v => !v)
		})
		.finally(async () => {
			if (await pathExists(target))
			{
				return Promise.reject(false)
			}
		})
	;
}
