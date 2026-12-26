/**
 * 取得本地倉庫的 .git/config 絕對路徑
 *
 * @param cwd - 起始路徑，未指定時使用 process.cwd()
 * @returns .git/config 路徑；找不到時回傳 undefined
 */
export declare function findConfigPathLocal(cwd?: string): string;
/**
 * 解析 git config 檔案為結構化設定物件
 *
 * @param file - git config 檔案路徑
 * @returns 含 core / remote / branch 區段的設定物件
 */
export declare function parseConfig(file: string): {
    core?: {
        repositoryformatversion?: number;
        filemode?: boolean;
        bare?: boolean;
        logallrefupdates?: boolean;
        symlinks?: boolean;
        ignorecase?: boolean;
        [k: string]: unknown;
    };
    remote?: Record<string | 'origin', {
        url?: string;
        fetch?: string;
        [k: string]: unknown;
    }>;
    branch?: Record<string | 'master', {
        remote?: 'origin' | string;
        merge?: string;
        [k: string]: unknown;
    }>;
};
/**
 * 取得 remote 的 fetch URL：
 * 優先取 master 分支綁定的 remote，回退 origin，
 * 仍無結果時逐一遍歷已設定的 remote
 */
export declare function filterRemoteUrl(o: ReturnType<typeof parseConfig>): string;
export default findConfigPathLocal;
