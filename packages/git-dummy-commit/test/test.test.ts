/// <reference types="node" />
import shell from 'shelljs';
import { after, before, test, type TestContext } from 'node:test';
import gitDummyCommit, { IOptionsGitDummyCommit } from '../index';
import { join } from 'path';

let options: IOptionsGitDummyCommit = {

}

before(() => {
	//shell.config.silent = true;
	shell.cd(__dirname);
})

after(() => {
	shell.cd(__dirname);
})

test(`create empty temporary git repo`, (t: TestContext) => {
	shell.rm('-rf', 'tmp');
	shell.mkdir('tmp');
	shell.cd('tmp');
	shell.exec('git init');
})

test('Create dummy commits', (t: TestContext) =>
{
	shell.cd(join(__dirname, 'tmp'));

	gitDummyCommit('awesome commit');
	t.assert.ok(shell.exec('git log').stdout.match(/\sawesome commit\s/));

	gitDummyCommit();
	t.assert.ok(shell.exec('git log').stdout.match(/\sTest commit\s/));

	gitDummyCommit([]);
	t.assert.ok(shell.exec('git log').stdout.match(/\sTest commit[\w\W]*Test commit\s/));

	gitDummyCommit('     ');
	t.assert.ok(shell
		.exec('git log')
		.stdout.match(/\sTest commit[\w\W]*Test commit[\w\W]*Test commit\s/));

	gitDummyCommit('');
	t.assert.ok(shell
		.exec('git log')
		.stdout.match(
			/\sTest commit[\w\W]*Test commit[\w\W]*Test commit[\w\W]*Test commit\s/,
		));

	gitDummyCommit(['unicorns', 'rainbows']);
	t.assert.ok(shell.exec('git log').stdout.match(/\sunicorns\s/));
	t.assert.ok(shell.exec('git log').stdout.match(/\srainbows\s/));

	gitDummyCommit([' ', 'balloons']);
	t.assert.ok(shell
		.exec('git log')
		.stdout.match(
			/Test commit[\w\W]*Test commit[\w\W]*Test commit[\w\W]*Test commit[\w\W]*Test commit\s/,
		));
	t.assert.ok(shell.exec('git log').stdout.match(/\sballoons\s/));

	/**
	 * 含引號與分號等 shell 特殊字元的訊息須原樣寫入 commit message，
	 * 不得被 shell 解釋或截斷
	 */
	gitDummyCommit('";touch a;"');
	t.assert.ok(shell.exec('git log').stdout.match(/";touch a;"/));
});
