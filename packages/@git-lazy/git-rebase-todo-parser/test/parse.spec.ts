//@noUnusedParameters:false
/// <reference types="node" />

import { resolve } from 'path';
import { test, type TestContext } from 'node:test';
import { parseRebaseTodo } from '../src';

test(`parseRebaseTodo`, (t: TestContext) =>
{
	const file = resolve(__dirname, './file/git-rebase-todo.txt');

	let actual = parseRebaseTodo(file);

	t.assert.snapshot(actual);

});
