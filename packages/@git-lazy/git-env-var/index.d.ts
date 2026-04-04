/**
 * Git 環境變數型別定義與輔助函式
 * Git environment variable type definitions and helper functions
 *
 * 本模組定義了 Git 支援的所有環境變數型別，並提供便捷的存取函式。
 * 透過擴充 NodeJS.ProcessEnv 介面，讓 TypeScript 能在存取 process.env 時
 * 獲得完整的型別提示與自動補全。
 *
 * This module defines type definitions for all Git-supported environment variables
 * and provides convenient accessor functions. By extending the NodeJS.ProcessEnv
 * interface, TypeScript gains full type hints and autocompletion when accessing
 * process.env.
 *
 * @see https://git-scm.com/book/en/v2/Git-Internals-Environment-Variables
 * @packageDocumentation
 */
/**
 * Git 環境變數介面
 * Git environment variable interface
 *
 * 定義所有 Git 支援的環境變數，按照 Git 官方文件分類：
 * - Global Behavior（全域行為）
 * - Repository Locations（儲存庫位置）
 * - Pathspecs（路徑規格）
 * - Committing（提交相關）
 * - Networking（網路相關）
 * - Diffing and Merging（差異比較與合併）
 * - Debugging（除錯相關）
 * - Miscellaneous（其他）
 *
 * Defines all Git-supported environment variables, categorized according to
 * Git official documentation.
 *
 * @see https://git-scm.com/book/en/v2/Git-Internals-Environment-Variables
 */
export interface IGitEnv {
    /** ==================== Global Behavior（全域行為） ==================== */
    /**
     * Git 可執行檔案的路徑
     * Path to Git executable files
     *
     * 用於指定 Git 內部命令的搜尋路徑，當 Git 需要呼叫子程序時使用。
     * Used to specify the search path for Git internal commands when Git
     * needs to spawn subprocesses.
     */
    GIT_EXEC_PATH?: string;
    /**
     * 使用者家目錄路徑
     * User home directory path
     *
     * Git 用於尋找全域設定檔（~/.gitconfig）的位置。
     * Git uses this to locate the global configuration file (~/.gitconfig).
     */
    HOME?: string;
    /**
     * Git 安裝前綴路徑
     * Git installation prefix path
     *
     * 用於指定 Git 安裝的根目錄，影響設定檔和執行檔的搜尋路徑。
     * Used to specify the root directory of Git installation, affecting
     * the search paths for configuration files and executables.
     */
    PREFIX?: string;
    /**
     * 停用系統層級設定檔
     * Disable system-level configuration file
     *
     * 設定為任意值時，Git 將不會讀取系統層級的 gitconfig 檔案
     *（例如 /etc/gitconfig）。用於隔離環境或測試場景。
     * When set to any value, Git will not read the system-level gitconfig
     * file (e.g., /etc/gitconfig). Useful for isolated environments or
     * testing scenarios.
     */
    GIT_CONFIG_NOSYSTEM?: string;
    /**
     * 預設分頁程式
     * Default pager program
     *
     * 指定 Git 輸出分頁時使用的程式（如 less、more）。
     * 優先於 core.pager 設定。
     * Specifies the program to use for paging Git output (e.g., less, more).
     * Takes precedence over the core.pager setting.
     */
    GIT_PAGER?: string;
    /**
     * 預設編輯器
     * Default editor program
     *
     * 指定 Git 用於編輯提交訊息、標籤訊息等的文字編輯器。
     * 優先於 core.editor 設定。
     * Specifies the text editor Git uses for editing commit messages,
     * tag messages, etc. Takes precedence over the core.editor setting.
     */
    GIT_EDITOR?: string;
    /**
     * .git 目錄的位置
     * Location of the .git directory
     *
     * 若未指定，Git 會從當前目錄開始向上搜尋，直到找到 .git 目錄
     * 或到達家目錄/根目錄為止。
     * If not specified, Git walks up the directory tree until it finds
     * a .git directory or reaches ~ or /.
     */
    GIT_DIR?: string;
    /**
     * 停止向上搜尋的目錄清單
     * List of directories to stop upward search
     *
     * 以分號（Windows）或冒號（Unix）分隔的目錄清單。
     * 當 Git 向上搜尋 .git 目錄時，到達此清單中的目錄就會停止。
     * 用於避免在大型檔案系統上進行無效的向上搜尋。
     * Semicolon (Windows) or colon (Unix) separated list of directories.
     * Git stops searching upward when it reaches any directory in this list.
     * Used to avoid futile upward searches on large filesystems.
     */
    GIT_CEILING_DIRECTORIES?: string;
    /**
     * 工作樹目錄的路徑
     * Path to the working tree directory
     *
     * 指定 Git 工作目錄的位置，允許 .git 目錄與工作目錄分離。
     * 常與 GIT_DIR 搭配使用於裸儲存庫或分離式佈署場景。
     * Specifies the location of Git's working directory, allowing the
     * .git directory to be separate from the working directory.
     * Often used with GIT_DIR for bare repositories or detached deployments.
     */
    GIT_WORK_TREE?: string;
    /**
     * 索引檔案（暫存區）的路徑
     * Path to the index file (staging area)
     *
     * 用於指定暫存區檔案的自訂位置，預設為 .git/index。
     * Used to specify a custom location for the staging area file,
     * defaulting to .git/index.
     */
    GIT_INDEX_FILE?: string;
    /**
     * 物件資料庫目錄
     * Object database directory
     *
     * 指定 Git 物件（blob、tree、commit）的儲存目錄。
     * 預設為 .git/objects，用於自訂物件儲存位置。
     * Specifies the storage directory for Git objects (blobs, trees, commits).
     * Defaults to .git/objects, used for custom object storage locations.
     */
    GIT_OBJECT_DIRECTORY?: string;
    /**
     * 替代物件資料庫目錄清單
     * Alternate object database directories list
     *
     * 以分號（Windows）或冒號（Unix）分隔的目錄清單，
     * 用於指定額外的物件搜尋路徑。常見於子模組或物件共享場景。
     * Semicolon (Windows) or colon (Unix) separated list of directories
     * for additional object search paths. Commonly used in submodule
     * or object sharing scenarios.
     */
    GIT_ALTERNATE_OBJECT_DIRECTORIES?: string;
    /**
     * 啟用 Glob 路徑規格
     * Enable glob pathspecs
     *
     * 設定後，路徑規格中的 *, ?, [] 等字元會被解釋為 glob 模式。
     * 例如：*.txt 會匹配所有 .txt 檔案。
     * When set, characters like *, ?, [] in pathspecs are interpreted as
     * glob patterns. For example: *.txt matches all .txt files.
     */
    GIT_GLOB_PATHSPECS?: string;
    /**
     * 停用 Glob 路徑規格
     * Disable glob pathspecs
     *
     * 設定後，路徑規格中的特殊字元會被視為字面值，而非 glob 模式。
     * 用於處理包含 *, ? 等特殊字元的檔名。
     * When set, special characters in pathspecs are treated as literal
     * values rather than glob patterns. Useful for filenames containing
     * *, ?, and other special characters.
     */
    GIT_NOGLOB_PATHSPEC?: string;
    /**
     * 啟用字面值路徑規格
     * Enable literal pathspecs
     *
     * 設定後，所有路徑規格都會被視為字面值，不會進行任何模式匹配。
     * 優先於 GIT_GLOB_PATHSPECS 和 GIT_NOGLOB_PATHSPEC。
     * When set, all pathspecs are treated as literal values without any
     * pattern matching. Takes precedence over GIT_GLOB_PATHSPECS and
     * GIT_NOGLOB_PATHSPEC.
     */
    GIT_LITERAL_PATHSPECS?: string;
    /**
     * 啟用不區分大小寫的路徑規格
     * Enable case-insensitive pathspecs
     *
     * 設定後，路徑匹配時忽略大小寫差異。
     * 例如：README.md 會匹配 readme.md、Readme.MD 等。
     * When set, path matching ignores case differences.
     * For example: README.md matches readme.md, Readme.MD, etc.
     */
    GIT_ICASE_PATHSPECS?: string;
    /**
     * 提交作者名稱
     * Commit author name
     *
     * 覆蓋 user.name 設定，指定當前提交的作者名稱。
     * Overrides the user.name setting for the current commit's author name.
     */
    GIT_AUTHOR_NAME?: string;
    /**
     * 提交作者電子郵件
     * Commit author email
     *
     * 覆蓋 user.email 設定，指定當前提交的作者電子郵件。
     * Overrides the user.email setting for the current commit's author email.
     */
    GIT_AUTHOR_EMAIL?: string;
    /**
     * 提交作者日期
     * Commit author date
     *
     * 指定提交的作者日期，格式為 Unix 時間戳或 ISO 8601 格式。
     * 用於覆寫或修訂歷史提交的日期。
     * Specifies the author date for a commit, in Unix timestamp or
     * ISO 8601 format. Used to override or amend historical commit dates.
     */
    GIT_AUTHOR_DATE?: string;
    /**
     * 提交者名稱
     * Committer name
     *
     * 指定實際執行提交操作的人員名稱。
     * 與作者名稱不同，提交者是實際執行 git commit 的人。
     * Specifies the name of the person who actually performed the commit.
     * Unlike the author name, the committer is the person who actually
     * ran git commit.
     */
    GIT_COMMITTER_NAME?: string;
    /**
     * 提交者電子郵件
     * Committer email
     *
     * 指定實際執行提交操作的人員電子郵件。
     * Specifies the email of the person who actually performed the commit.
     */
    GIT_COMMITTER_EMAIL?: string;
    /**
     * 提交者日期
     * Committer date
     *
     * 指定實際執行提交操作的日期。
     * 與作者日期不同，這是提交動作實際發生的時間。
     * Specifies the date when the commit was actually performed.
     * Unlike the author date, this is when the commit action actually occurred.
     */
    GIT_COMMITTER_DATE?: string;
    /**
     * 預設電子郵件地址
     * Default email address
     *
     * 當 user.email 和 GIT_AUTHOR_EMAIL 都未設定時的備用電子郵件。
     * Fallback email address when both user.email and GIT_AUTHOR_EMAIL
     * are not set.
     */
    EMAIL?: string;
    /**
     * 啟用 cURL 詳細輸出
     * Enable cURL verbose output
     *
     * 設定後，Git 會顯示所有 HTTP/HTTPS 請求的詳細資訊，
     * 用於診斷網路連線問題。
     * When set, Git displays detailed information about all HTTP/HTTPS
     * requests, useful for diagnosing network connectivity issues.
     */
    GIT_CURL_VERBOSE?: string;
    /**
     * 停用 SSL 憑證驗證
     * Disable SSL certificate verification
     *
     * ⚠️ 安全風險：僅用於開發或測試環境。
     * 設定後，Git 不會驗證 HTTPS 連線的 SSL 憑證。
     * ⚠️ Security risk: For development or testing environments only.
     * When set, Git does not verify SSL certificates for HTTPS connections.
     */
    GIT_SSL_NO_VERIFY?: string;
    /**
     * HTTP 低速限制（位元組/秒）
     * HTTP low speed limit (bytes/second)
     *
     * 與 GIT_HTTP_LOW_SPEED_TIME 搭配使用，當傳輸速度低於此值
     * 且持續時間超過設定值時，Git 會中止連線。
     * Used with GIT_HTTP_LOW_SPEED_TIME, Git aborts the connection when
     * transfer speed falls below this value for longer than the set time.
     */
    GIT_HTTP_LOW_SPEED_LIMIT?: string;
    /**
     * HTTP 低速限制時間（秒）
     * HTTP low speed time (seconds)
     *
     * 與 GIT_HTTP_LOW_SPEED_LIMIT 搭配使用，定義觸發中止的持續時間。
     * Used with GIT_HTTP_LOW_SPEED_LIMIT, defines the duration that
     * triggers abort.
     */
    GIT_HTTP_LOW_SPEED_TIME?: string;
    /**
     * HTTP 使用者代理字串
     * HTTP user agent string
     *
     * 自訂 Git HTTP 請求的 User-Agent 標頭。
     * 用於識別請求來源或繞過某些伺服器的限制。
     * Customizes the User-Agent header for Git HTTP requests.
     * Used to identify the request source or bypass certain server restrictions.
     */
    GIT_HTTP_USER_AGENT?: string;
    /**
     * 差異比較選項
     * Diff options
     *
     * 傳遞給 diff 程式的額外參數。
     * 例如：設定 -U0 可顯示零行上下文。
     * Additional arguments passed to the diff program.
     * For example: setting -U0 shows zero lines of context.
     */
    GIT_DIFF_OPTS?: string;
    /**
     * 外部差異比較程式
     * External diff program
     *
     * 指定用於顯示差異的自訂程式，取代內建的 diff 輸出。
     * 程式會接收兩個檔案路徑作為參數。
     * Specifies a custom program for displaying diffs, replacing the
     * built-in diff output. The program receives two file paths as arguments.
     */
    GIT_EXTERNAL_DIFF?: string;
    /**
     * 差異比較路徑計數器
     * Diff path counter
     *
     * 內部使用，表示當前正在比較的檔案序號（從 1 開始）。
     * Used internally, indicates the sequence number of the file
     * currently being compared (starting from 1).
     */
    GIT_DIFF_PATH_COUNTER?: string;
    /**
     * 差異比較路徑總數
     * Diff path total count
     *
     * 內部使用，表示本次差異比較涉及的檔案總數。
     * Used internally, indicates the total number of files involved
     * in the current diff comparison.
     */
    GIT_DIFF_PATH_TOTAL?: string;
    /**
     * 合併詳細程度
     * Merge verbosity level
     *
     * 控制合併過程中的輸出詳細程度（0-5）。
     * 數值越高，輸出越詳細。預設為 2。
     * Controls the verbosity of merge output (0-5).
     * Higher values produce more detailed output. Default is 2.
     */
    GIT_MERGE_VERBOSITY?: string;
    /**
     * 啟用追蹤輸出
     * Enable trace output
     *
     * 設定為 1 或 2 可啟用基本或詳細追蹤。
     * 也可指定檔案路徑將追蹤輸出寫入檔案。
     * Set to 1 or 2 to enable basic or verbose tracing.
     * Can also specify a file path to write trace output to a file.
     */
    GIT_TRACE?: string;
    /**
     * 啟用封包存取追蹤
     * Enable pack access tracing
     *
     * 追蹤 Git 物件資料庫的封包檔案存取操作，
     * 用於診斷效能問題。
     * Traces pack file access operations in the Git object database,
     * useful for diagnosing performance issues.
     */
    GIT_TRACE_PACK_ACCESS?: string;
    /**
     * 啟用網路封包追蹤
     * Enable network packet tracing
     *
     * 追蹤所有網路通訊的封包內容，
     * 用於診斷遠端儲存庫連線問題。
     * Traces the content of all network communication packets,
     * useful for diagnosing remote repository connection issues.
     */
    GIT_TRACE_PACKET?: string;
    /**
     * 啟用效能追蹤
     * Enable performance tracing
     *
     * 顯示各操作的執行時間，用於效能分析和瓶頸定位。
     * Displays execution time for each operation, useful for performance
     * analysis and bottleneck identification.
     */
    GIT_TRACE_PERFORMANCE?: string;
    /**
     * 啟用初始化追蹤
     * Enable setup tracing
     *
     * 追蹤 Git 初始化過程，包括設定檔讀取和環境偵測。
     * 用於診斷 Git 啟動問題。
     * Traces the Git initialization process, including configuration
     * file reading and environment detection. Useful for diagnosing
     * Git startup issues.
     */
    GIT_TRACE_SETUP?: string;
    /**
     * SSH 程式路徑
     * SSH program path
     *
     * 指定用於 SSH 連線的程式路徑，預設為 ssh。
     * 可用於指定自訂 SSH 用戶端或傳遞額外參數。
     * Specifies the path to the program used for SSH connections,
     * defaulting to ssh. Can be used to specify a custom SSH client
     * or pass additional arguments.
     */
    GIT_SSH?: string;
    /**
     * 密碼詢問程式
     * Password prompt program
     *
     * 指定用於詢問使用者名稱和密碼的程式。
     * 當 Git 需要認證但無法使用終端互動時使用。
     * Specifies the program used to prompt for username and password.
     * Used when Git needs authentication but cannot use terminal interaction.
     */
    GIT_ASKPASS?: string;
    /**
     * Git 命名空間
     * Git namespace
     *
     * 用於隔離同一儲存庫內的 refs，常見於伺服器端。
     * 例如：多個使用者共享同一個物理儲存庫但有不同的 refs。
     * Used to isolate refs within the same repository, commonly used
     * on the server side. For example: multiple users sharing the same
     * physical repository but with different refs.
     */
    GIT_NAMESPACE?: string;
    /**
     * 停用輸出緩衝
     * Disable output buffering
     *
     * 設定為 1 時，Git 會立即輸出而非緩衝。
     * 用於管道處理或即時顯示場景。
     * When set to 1, Git outputs immediately instead of buffering.
     * Used for pipe processing or real-time display scenarios.
     */
    GIT_FLUSH?: string;
    /**
     * Reflog 動作描述
     * Reflog action description
     *
     * 自訂 reflog 中顯示的動作描述。
     * 用於標識自動化腳本或工具執行的操作。
     * Customizes the action description shown in the reflog.
     * Used to identify operations performed by automated scripts or tools.
     */
    GIT_REFLOG_ACTION?: string;
}
/**
 * 擴充 NodeJS.ProcessEnv 介面以包含 Git 環境變數
 * Extend NodeJS.ProcessEnv interface to include Git environment variables
 *
 * 透過全域宣告擴充，讓 TypeScript 在存取 process.env 時
 * 能獲得 Git 環境變數的型別提示。
 * Through global declaration augmentation, TypeScript gains type hints
 * for Git environment variables when accessing process.env.
 */
declare global {
    namespace NodeJS {
        interface ProcessEnv extends IGitEnv {
        }
    }
}
/**
 * 取得指定的 Git 環境變數值
 * Get the value of a specified Git environment variable
 *
 * 此函式提供型別安全的 Git 環境變數存取方式。
 * 可選擇傳入自訂的環境物件，方便測試或模擬場景。
 *
 * This function provides type-safe access to Git environment variables.
 * An optional custom environment object can be passed for testing or
 * mocking scenarios.
 *
 * @param key - Git 環境變數名稱 / Git environment variable name
 * @param env - 可選的環境物件，預設使用 process.env / Optional environment object, defaults to process.env
 * @returns 環境變數值，若不存在則回傳 undefined / Environment variable value, or undefined if not present
 *
 * @example
 * ```typescript
 * import getGitEnv from '@git-lazy/git-env-var';
 *
 * // 取得 GIT_DIR 環境變數
 * const gitDir = getGitEnv('GIT_DIR');
 * console.log(gitDir); // 可能輸出: '/path/to/.git'
 * ```
 *
 * @example
 * ```typescript
 * import { getGitEnv } from '@git-lazy/git-env-var';
 *
 * // 使用自訂環境物件（適用於測試）
 * const mockEnv = {
 *   GIT_AUTHOR_NAME: 'Test User',
 *   GIT_AUTHOR_EMAIL: 'test@example.com'
 * };
 *
 * const authorName = getGitEnv('GIT_AUTHOR_NAME', mockEnv);
 * console.log(authorName); // 輸出: 'Test User'
 * ```
 *
 * @example
 * ```typescript
 * import getGitEnv from '@git-lazy/git-env-var';
 *
 * // 檢查是否啟用 SSL 驗證
 * const sslNoVerify = getGitEnv('GIT_SSL_NO_VERIFY');
 * if (sslNoVerify) {
 *   console.warn('SSL verification is disabled!');
 * }
 * ```
 */
export declare function getGitEnv(key: keyof IGitEnv, env?: Record<string, string>): string;
export default getGitEnv;
