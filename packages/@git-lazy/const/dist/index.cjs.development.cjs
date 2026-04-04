'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

/**
 * Git 執行緩衝區上限常數
 * Git execution buffer size limit constant
 *
 * 防止 git 子程序執行時因輸出過大而觸發 ENOBUFS（緩衝區溢出）錯誤。
 * 當 git 命令產生大量輸出（如大型倉庫的 git log 或 git diff）時，
 * 預設緩衝區大小不足會導致程序異常終止。
 *
 * Prevents ENOBUFS (buffer overflow) errors when executing git subprocesses
 * due to excessive output. When git commands produce large amounts of output
 * (such as git log or git diff for large repositories), the default buffer
 * size may be insufficient, causing the process to terminate abnormally.
 *
 * @see https://www.cxyzjd.com/article/F_Origin/108589968
 *
 * @example
 * ```typescript
 * import { GitExecMaxBuffer } from '@git-lazy/const';
 * import { execSync } from 'child_process';
 *
 * // 執行可能產生大量輸出的 git 命令
 * // Execute git commands that may produce large output
 * const output = execSync('git log --all --oneline', {
 *   maxBuffer: GitExecMaxBuffer,
 * });
 * ```
 *
 * @example
 * ```typescript
 * import { GitExecMaxBuffer } from '@git-lazy/const';
 * import { execa } from 'execa';
 *
 * // 使用 execa 執行 git 命令
 * // Execute git command with execa
 * const { stdout } = await execa('git', ['diff', '--stat'], {
 *   maxBuffer: GitExecMaxBuffer,
 * });
 * ```
 */
const GitExecMaxBuffer = 1024 * 1024 * 100;

exports.GitExecMaxBuffer = GitExecMaxBuffer;
//# sourceMappingURL=index.cjs.development.cjs.map
