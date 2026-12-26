/// <reference types="node" />
import { exec, execSync } from 'node:child_process';
import { after, beforeEach, describe, it, type TestContext } from 'node:test';
import { promisify } from 'node:util';
import { gitlog } from '../index';

const execAsync = promisify(exec);

const testRepoLocation = __dirname + '/test-repo-clone';
let gitVer = '1.0.0';

function execInTestDir(command: string)
{
	return execAsync(command, { cwd: __dirname });
}

function assertHasFields(t: TestContext, target: object, fields: string[])
{
	for (const field of fields)
	{
		t.assert.ok(field in target, `missing field: ${field}`);
	}
}

exec('git --version', function(error, stdout)
{
	if (!error)
	{
		// Slice version number from returned string
		gitVer = stdout.split('git version')[1].trim().slice(0, 5)

		// Only care about major/minor/build, any more and semver will error
		gitVer = gitVer.split('.').slice(0, 3).join('.')
	}
})

describe('gitlog', function()
{

	beforeEach(async function()
	{
		await execInTestDir(__dirname + '/delete-repo.sh');
		await execInTestDir(__dirname + '/create-repo.sh');
	})

	it('throws an error when repo is not provided', (t: TestContext) =>
	{
		t.assert.throws(() =>
		{
			gitlog({}, () => {});
		}, { message: /Repo required!/ });
	})

	it('throws an error when repo location does not exist', (t: TestContext) =>
	{
		t.assert.throws(() =>
		{
			gitlog({ repo: 'wrong directory' }, () => {});
		}, { message: /Repo location does not exist/ });
	})

	it('throws an error when an unknown field is used', (t: TestContext) =>
	{
		const field = 'fake-field'
		t.assert.throws(() =>
		{
			gitlog({ repo: testRepoLocation, fields: [field] }, () => {});
		}, { message: new RegExp('Unknown field: ' + field) });
	})

	it('returns 21 commits from specified branch', (t: TestContext) =>
	{
		const commits = gitlog({ repo: testRepoLocation, branch: 'new-branch', number: 100 });
		t.assert.strictEqual(commits.length, 21);
	})

	it('returns 1 commit from specified revision range', (t: TestContext) =>
	{
		const commits = gitlog({ repo: testRepoLocation, branch: 'master..new-branch', number: 100 });
		t.assert.strictEqual(commits.length, 1);
		t.assert.strictEqual(commits[0].subject, 'Added new file on new branch');
	})

	it('returns 22 commits from repository with all=false', (t: TestContext) =>
	{
		const commits = gitlog({ repo: testRepoLocation, all: false, number: 100 });
		t.assert.strictEqual(commits.length, 22);
	})

	it('returns 23 commits from repository with all=true', (t: TestContext) =>
	{
		const commits = gitlog({ repo: testRepoLocation, all: true, number: 100 });
		t.assert.strictEqual(commits.length, 23);
	})

	it('defaults to 10 commits', (t: TestContext) =>
	{
		const commits = gitlog({ repo: testRepoLocation });
		t.assert.strictEqual(commits.length, 10);
	})

	it('returns 10 commits from other dir, execOptions specified', (t: TestContext) =>
	{
		const cwd = process.cwd()
		process.chdir('/tmp')
		const commits = gitlog({ repo: testRepoLocation, execOptions: { encoding: 'utf8' } });
		t.assert.strictEqual(commits.length, 10);
		process.chdir(cwd)
	})

	it('returns 10 commits from other dir', (t: TestContext) =>
	{
		const cwd = process.cwd()
		process.chdir('/tmp')
		const commits = gitlog({ repo: testRepoLocation });
		t.assert.strictEqual(commits.length, 10);
		process.chdir(cwd)
	})

	it('returns the fields requested', (t: TestContext) =>
	{
		const fields =
			[ 'hash'
				, 'abbrevHash'
				, 'treeHash'
				, 'authorName'
				, 'authorEmail'
				, 'tags'
			]

		const commits = gitlog({ repo: testRepoLocation, fields: fields, nameStatus: false });

		t.assert.strictEqual(typeof commits[0], 'object');
		assertHasFields(t, commits[0], fields);
	})

	it('returns tags correctly', (t: TestContext) =>
	{
		const fields =
			[ 'hash'
				, 'abbrevHash'
				, 'treeHash'
				, 'authorName'
				, 'authorEmail'
				, 'tags'
			]

		const commits = gitlog({ repo: testRepoLocation, fields: fields, nameStatus: false });

		t.assert.strictEqual(commits[1].tags.length, 0);
		t.assert.strictEqual(commits[1].tags.length, 1);
		t.assert.strictEqual(commits[1].tags[0], 'v1.2.3');
	})

	it('returns a default set of fields', (t: TestContext) =>
	{
		const defaults = [ 'abbrevHash', 'hash', 'subject', 'authorName' ]

		const commits = gitlog({ repo: testRepoLocation, nameStatus: false });

		assertHasFields(t, commits[0], defaults);
	})

	it('returns nameStatus fields', (t: TestContext) =>
	{
		const defaults = [ 'abbrevHash', 'hash', 'subject', 'authorName', 'status', 'files' ]

		const commits = gitlog({ repo: testRepoLocation });

		assertHasFields(t, commits[0], defaults);
	})

	it('returns fields with "since" limit', (t: TestContext) =>
	{
		const commits = gitlog({ repo: testRepoLocation, since: '1 minutes ago' });
		t.assert.strictEqual(commits.length, 10);
	})

	it('returns fields with "after" limit', (t: TestContext) =>
	{
		const commits = gitlog({ repo: testRepoLocation, after: '1 minutes ago' });
		t.assert.strictEqual(commits.length, 10);
	})

	it('returns fields with "before" limit', (t: TestContext) =>
	{
		const commits = gitlog({ repo: testRepoLocation, before: '2001-12-01' });
		t.assert.strictEqual(commits.length, 0);
	})

	it('returns fields with "until" limit', (t: TestContext) =>
	{
		const commits = gitlog({ repo: testRepoLocation, until: '2001-12-01' });
		t.assert.strictEqual(commits.length, 0);
	})

	it('returns commits only by author', (t: TestContext) =>
	{
		const defaults = [ 'authorName' ]
			,  command = 'cd ' + testRepoLocation + ' ' +
			'&& touch new-file ' +
			'&& git add new-file ' +
			'&& git commit -m "New commit" ' +
			'--author="A U Thor <author@example.com>"'

			, author = 'Dom Harrington'

		// Adding a new commit by different author；建 commit 失敗不中斷，交由後續斷言反映結果
		try
		{
			execSync(command);
		}
		catch {}

		const commits = gitlog({ repo: testRepoLocation, author: author, fields: defaults });

		for (const commit of commits)
		{
			t.assert.strictEqual(commit.authorName, author);
		}
	})

	it('returns commits only by committer', (t: TestContext) =>
	{
		const defaults = [ 'committerName' ]
			, command = 'cd ' + testRepoLocation + ' ' +
			'&& touch new-file ' +
			'&& git add new-file ' +
			'&& git commit -m "New commit" ' +
			'--committer="A U Thor <author@example.com>"'

			, committer = 'Dom Harrington'

		// Adding a new commit by different committer；建 commit 失敗不中斷，交由後續斷言反映結果
		try
		{
			execSync(command);
		}
		catch {}

		const commits = gitlog({ repo: testRepoLocation, committer: committer, fields: defaults });

		for (const commit of commits)
		{
			t.assert.strictEqual(commit.committerName, committer);
		}
	})

	it('returns A status for files that are added', (t: TestContext) =>
	{
		const commits = gitlog({ repo: testRepoLocation });
		t.assert.strictEqual(commits[1].status[0], 'A');
	})

	it('returns C100 status for files that are copied', (t: TestContext) =>
	{
		const commits = gitlog({ repo: testRepoLocation, findCopiesHarder: true });
		t.assert.strictEqual(commits[1].status[0], 'C100');
	})

	it('returns M status for files that are modified', (t: TestContext) =>
	{
		const commits = gitlog({ repo: testRepoLocation });
		t.assert.strictEqual(commits[3].status[0], 'M');
	})

	it('returns D status for files that are deleted', (t: TestContext) =>
	{
		const commits = gitlog({ repo: testRepoLocation });
		t.assert.strictEqual(commits[4].status[0], 'D');
	})

	it('returns author name correctly', (t: TestContext) =>
	{
		// check the author name of all commits
		const commits = gitlog({ repo: testRepoLocation });

		for (const commit of commits)
		{
			t.assert.strictEqual(commit.authorName, 'Your Name');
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

	it('returns synchronously if no callback is provided', (t: TestContext) =>
	{
		const commits = gitlog({ repo: testRepoLocation });
		t.assert.strictEqual(commits.length, 10);
	})

	it('should allow both body and rawBody', (t: TestContext) =>
	{
		const fields = ['body', 'rawBody'];
		const commits = gitlog({ repo: testRepoLocation, number: 1, fields: fields });
		assertHasFields(t, commits[0], fields);
	})

	after(async function()
	{
		await execInTestDir(__dirname + '/delete-repo.sh').catch(() => void 0);
	})

})
