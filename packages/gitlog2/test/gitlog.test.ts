/// <reference types="node" />
import { crossSpawnGitAsync, crossSpawnGitSync, SpawnSyncOptions } from '@git-lazy/spawn';
import { after, before, beforeEach, describe, it, SuiteContext, type TestContext } from 'node:test';
import { gitlog, IFieldsArray, IOptions, IParseCommit } from '../index';
import { __TEST_ROOT } from './__root';
import { tmpdir } from 'node:os';
import { _gitVersion } from './test-helper/git';
import * as fs from 'fs-extra';
import { join } from 'upath2';
import { gitRoot } from 'git-root2/core';
import { pathIsSame } from 'path-is-same';
import
	{
		setGlobalSnapshotSerializers,
		setGlobalSnapshotSerializersWithInspect,
	} from '@lazy-assert/node-snapshot-serializers';
import { snapshot } from 'node:test';

setGlobalSnapshotSerializers({
	snapshot,
	snapshotOptions: {
		hooks: [
			(value: unknown) =>
			{
				if (!value || typeof value !== 'object') return;

				if ('result' in value && Array.isArray(value.result) && value.result.length > 0)
				{
					const result = (value.result as IParseCommit[]).reduce((result, entry) => {

						entry = {
							...entry,
						};

						for (const field of [
							'hash',
							'abbrevHash',
							'treeHash',
							'authorName',
							'authorEmail',
						] satisfies IFieldsArray)
						{
							const value = entry[field];
							if (value?.length)
							{
								entry[field] = `<${field}>`;
							}
						}

						result.push(entry);

						return result;
					}, [] as IParseCommit[]);

					return {
						newValue: {
							...value,
							result,
						},
					};
				}

				if ('execOptions' in value)
				{
					let execOptions = value.execOptions as SpawnSyncOptions;
					if (execOptions)
					{
						execOptions = {
							...execOptions,
							cwd: '<cwd>',
						};
					}
					return {
						newValue: {
							...value,
							execOptions,
						},
					};
				}
			},
		],
	},
});

const testRepoLocation = join(__TEST_ROOT, 'test-repo-clone');

const resetRepoScript = join(__TEST_ROOT, 'delete-repo.sh');
const deleteRepoScriptAll = join(__TEST_ROOT, 'delete-repo-all.sh');

const createRepoScript = join(__TEST_ROOT, 'create-repo.sh');

const otherDir = tmpdir();

const requestedFields = ['hash', 'abbrevHash', 'treeHash', 'authorName', 'authorEmail', 'tags'] satisfies IFieldsArray;
const defaultFields = ['abbrevHash', 'hash', 'subject', 'authorName'] satisfies IFieldsArray;
const nameStatusFields = [...defaultFields, 'status', 'files'] satisfies IFieldsArray;

const gitVer = _gitVersion();

function runGitlogInTestRepo(t: TestContext, options: IOptions = {})
{
	const result = gitlog({ repo: testRepoLocation, ...options });

	t.assert.snapshot({
		options,
		length: result.length,
		result,
	});

	return result;
}

function execScriptInTestDir(command: string)
{
	return crossSpawnGitAsync('D:/msys64/git-bash.exe', [
		command,
	], {
		cwd: __TEST_ROOT,
		stdio: 'inherit',
	});
}

function commitInTestRepo(t: TestContext, flag: '--author' | '--committer', identity: string)
{
	const repoRoot = getTestRepoRoot(t);

	const options: SpawnSyncOptions = {
		cwd: repoRoot,
	};
	fs.ensureFileSync(repoRoot + '/new-file');
	crossSpawnGitSync('git', ['add', 'new-file'], options);
	crossSpawnGitSync('git', ['commit', '-m', 'New commit', `${flag}=${identity}`], options);
}

function getTestRepoRoot(t: TestContext)
{
	const repoRoot = gitRoot(testRepoLocation);

	if (!pathIsSame(repoRoot, testRepoLocation))
	{
		t.assert.equal(repoRoot, testRepoLocation, 'Repository root does not match test repo location');
		t.assert.fail('Repository root does not match test repo location');
	}

	return repoRoot;
}

function assertHasFields(t: TestContext, target: object, fields: readonly string[])
{
	for (const field of fields)
	{
		t.assert.ok(field in target, `missing field: ${field}`);
	}
}

let resetCount = 0;

describe('gitlog throws errors', function ()
{

	it('throws an error when repo is not provided', (t: TestContext) =>
	{
		t.assert.throws(() =>
		{
			gitlog({}, () => { });
		}, { message: /Repo required!/ });
	})

	it('throws an error when repo location does not exist', (t: TestContext) =>
	{
		t.assert.throws(() =>
		{
			gitlog({ repo: 'wrong directory' }, () => { });
		}, { message: /Repo location does not exist/ });
	})

	it('throws an error when an unknown field is used', (t: TestContext) =>
	{
		const field = 'fake-field';
		t.assert.throws(() =>
		{
			gitlog({ repo: testRepoLocation, fields: [field] as any }, () => { });
		}, { message: new RegExp('Unknown field: ' + field) });
	})

});

before(async () =>
{
	await execScriptInTestDir(deleteRepoScriptAll);
	await execScriptInTestDir(createRepoScript);
})

describe('gitlog', function ()
{
	beforeEach(async function ()
	{
		console.log(++resetCount)
		await execScriptInTestDir(resetRepoScript);
	})

	it('returns 10 commits from other dir, execOptions specified', (t: TestContext) =>
	{
		process.chdir(otherDir)
		const commits = runGitlogInTestRepo(t, { execOptions: { encoding: 'utf8' } });
		t.assert.strictEqual(commits.length, 10);
		process.chdir(__TEST_ROOT)
	})

	it('returns 10 commits from other dir', (t: TestContext) =>
	{
		process.chdir(otherDir)
		const commits = runGitlogInTestRepo(t);
		t.assert.strictEqual(commits.length, 10);
		process.chdir(__TEST_ROOT)
	})

	it('returns commits only by author', (t: TestContext) =>
	{
		const defaults = ['authorName'] satisfies IFieldsArray;
		const author = 'Dom Harrington';

		commitInTestRepo(t, '--author', 'A U Thor <author@example.com>');

		const commits = runGitlogInTestRepo(t, { author: author, fields: defaults });

		for (const commit of commits)
		{
			t.assert.strictEqual(commit.authorName, author);
		}
	})

	it('returns commits only by committer', (t: TestContext) =>
	{
		const defaults = ['committerName'] satisfies IFieldsArray;
		const committer = 'Dom Harrington';

		commitInTestRepo(t, '--committer', 'A U Thor <author@example.com>');

		const commits = runGitlogInTestRepo(t, { committer: committer, fields: defaults });

		for (const commit of commits)
		{
			t.assert.strictEqual(commit.committerName, committer);
		}
	})

	// This fails inconsistently on different versions of git
	// https://github.com/domharrington/node-gitlog/issues/24
	//
	// it('returns R100 & D status for files that are renamed (100 is % of similarity) or A', function (t: TestContext) {
	//   gitlog({ repo: testRepoLocation, number: 100 }, function(err, commits) {
	//     if (semver.gte(gitVer, '2.0.0')){
	//       commits[5].status[0].should.equal('R100')
	//       commits[5].status[1].should.equal('D')
	//     } else {
	//       commits[5].status[0].should.equal('A')
	//     }
	//     done()
	//   })
	// })

	after(async function ()
	{
		// await execInTestDir(deleteRepoScript).catch(() => void 0);
	})

})

describe('check commits', (s: SuiteContext) =>
{
	before(async function ()
	{
		console.log(++resetCount)
		await execScriptInTestDir(resetRepoScript);
	})

	it('returns 21 commits from specified branch', (t: TestContext) =>
	{
		const commits = runGitlogInTestRepo(t, { branch: 'new-branch', number: 100 });
		t.assert.strictEqual(commits.length, 21);
	})

	it('returns 1 commit from specified revision range', (t: TestContext) =>
	{
		const commits = runGitlogInTestRepo(t, { branch: 'master..new-branch', number: 100 });
		t.assert.strictEqual(commits.length, 1);
		t.assert.strictEqual(commits[0].subject, 'Added new file on new branch');
	})

	it('returns 22 commits from repository with all=false', (t: TestContext) =>
	{
		const commits = runGitlogInTestRepo(t, { all: false, number: 100 });
		t.assert.strictEqual(commits.length, 22);
	})

	it('returns 23 commits from repository with all=true', (t: TestContext) =>
	{
		const commits = runGitlogInTestRepo(t, { all: true, number: 100 });
		t.assert.strictEqual(commits.length, 23);
	})

	it('defaults to 10 commits', (t: TestContext) =>
	{
		const commits = runGitlogInTestRepo(t);
		t.assert.strictEqual(commits.length, 10);
	})

	it('returns the fields requested', (t: TestContext) =>
	{
		const commits = runGitlogInTestRepo(t, { fields: requestedFields, nameStatus: false });

		t.assert.strictEqual(typeof commits[0], 'object');
		assertHasFields(t, commits[0], requestedFields);
	})

	it('returns tags correctly', (t: TestContext) =>
	{
		const commits = runGitlogInTestRepo(t, { fields: requestedFields, nameStatus: false });

		t.assert.strictEqual(commits[1].tags.length, 0);
		t.assert.strictEqual(commits[2].tags.length, 1);
		t.assert.strictEqual(commits[2].tags[0], 'v1.2.3');
	})

	it('returns a default set of fields', (t: TestContext) =>
	{
		const commits = runGitlogInTestRepo(t, { nameStatus: false });

		assertHasFields(t, commits[0], defaultFields);
	})

	it('returns nameStatus fields', (t: TestContext) =>
	{
		const commits = runGitlogInTestRepo(t);

		assertHasFields(t, commits[0], nameStatusFields);
	})

	it('returns fields with "since" limit', (t: TestContext) =>
	{
		const commits = runGitlogInTestRepo(t, { since: '1 minutes ago' });
		t.assert.strictEqual(commits.length, 10);
	})

	it('returns fields with "after" limit', (t: TestContext) =>
	{
		const commits = runGitlogInTestRepo(t, { after: '1 minutes ago' });
		t.assert.strictEqual(commits.length, 10);
	})

	it('returns fields with "before" limit', (t: TestContext) =>
	{
		const commits = runGitlogInTestRepo(t, { before: '2001-12-01' });
		t.assert.strictEqual(commits.length, 0);
	})

	it('returns fields with "until" limit', (t: TestContext) =>
	{
		const commits = runGitlogInTestRepo(t, { until: '2001-12-01' });
		t.assert.strictEqual(commits.length, 0);
	})

	it('returns A status for files that are added', (t: TestContext) =>
	{
		const commits = runGitlogInTestRepo(t);
		t.assert.strictEqual(commits[2].status[0], 'A');
	})

	it('returns C100 status for files that are copied', (t: TestContext) =>
	{
		const commits = runGitlogInTestRepo(t, { findCopiesHarder: true });
		t.assert.strictEqual(commits[2].status[0], 'C100');
	})

	it('returns M status for files that are modified', (t: TestContext) =>
	{
		const commits = runGitlogInTestRepo(t);
		t.assert.strictEqual(commits[3].status[0], 'M');
	})

	it('returns D status for files that are deleted', (t: TestContext) =>
	{
		const commits = runGitlogInTestRepo(t);
		t.assert.strictEqual(commits[4].status[0], 'D');
	})

	it('returns author name correctly', (t: TestContext) =>
	{
		// check the author name of all commits
		const commits = runGitlogInTestRepo(t);

		for (const commit of commits)
		{
			t.assert.strictEqual(commit.authorName, 'Your Name');
		}
	})

	it('returns synchronously if no callback is provided', (t: TestContext) =>
	{
		const commits = runGitlogInTestRepo(t);
		t.assert.strictEqual(commits.length, 10);
	})

	it('should allow both body and rawBody', (t: TestContext) =>
	{
		const fields = ['body', 'rawBody'] satisfies IFieldsArray;
		const commits = runGitlogInTestRepo(t, { number: 1, fields });
		assertHasFields(t, commits[0], fields);
	})

})
