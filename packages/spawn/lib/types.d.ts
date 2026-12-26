import { SpawnSyncOptions, SpawnOptions } from 'cross-spawn-extra';
import { SpawnASyncReturns, SpawnSyncReturns } from 'cross-spawn-extra';
export { SpawnSyncOptions, SpawnOptions, SpawnASyncReturns, SpawnSyncReturns };
export interface IOptionsCheck {
    throwError?: boolean;
    printStderr?: boolean;
}
export interface ISpawnGitSyncOptions extends SpawnSyncOptions, IOptionsCheck {
}
export interface ISpawnGitAsyncOptions extends SpawnOptions, IOptionsCheck {
}
