/**
 * Git 環境變數型別定義與輔助函式
 *
 * 本模組定義了 Git 支援的所有環境變數型別，並提供便捷的存取函式。
 * 透過擴充 NodeJS.ProcessEnv 介面，讓 TypeScript 能在存取 process.env 時
 * 獲得完整的型別提示與自動補全。
 *
 * @see https://git-scm.com/book/en/v2/Git-Internals-Environment-Variables
 * @packageDocumentation
 */

/**
 * Git 環境變數介面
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
 * @see https://git-scm.com/book/en/v2/Git-Internals-Environment-Variables
 */
export interface IGitEnv
{
	/** ==================== Global Behavior（全域行為） ==================== */

	/**
	 * Git 可執行檔案的路徑
	 *
	 * 用於指定 Git 內部命令的搜尋路徑，當 Git 需要呼叫子程序時使用。
	 */
	GIT_EXEC_PATH?: string

	/**
	 * 使用者家目錄路徑
	 *
	 * Git 用於尋找全域設定檔（~/.gitconfig）的位置。
	 */
	HOME?: string

	/**
	 * Git 安裝前綴路徑
	 *
	 * 用於指定 Git 安裝的根目錄，影響設定檔和執行檔的搜尋路徑。
	 */
	PREFIX?: string

	/**
	 * 停用系統層級設定檔
	 *
	 * 設定為任意值時，Git 將不會讀取系統層級的 gitconfig 檔案
	 *（例如 /etc/gitconfig）。用於隔離環境或測試場景。
	 */
	GIT_CONFIG_NOSYSTEM?: string

	/**
	 * 預設分頁程式
	 *
	 * 指定 Git 輸出分頁時使用的程式（如 less、more）。
	 * 優先於 core.pager 設定。
	 */
	GIT_PAGER?: string

	/**
	 * 預設編輯器
	 *
	 * 指定 Git 用於編輯提交訊息、標籤訊息等的文字編輯器。
	 * 優先於 core.editor 設定。
	 */
	GIT_EDITOR?: string

	/** ==================== Repository Locations（儲存庫位置） ==================== */

	/**
	 * .git 目錄的位置
	 *
	 * 若未指定，Git 會從當前目錄開始向上搜尋，直到找到 .git 目錄
	 * 或到達家目錄/根目錄為止。
	 */
	GIT_DIR?: string

	/**
	 * 停止向上搜尋的目錄清單
	 *
	 * 以分號（Windows）或冒號（Unix）分隔的目錄清單。
	 * 當 Git 向上搜尋 .git 目錄時，到達此清單中的目錄就會停止。
	 * 用於避免在大型檔案系統上進行無效的向上搜尋。
	 */
	GIT_CEILING_DIRECTORIES?: string

	/**
	 * 工作樹目錄的路徑
	 *
	 * 指定 Git 工作目錄的位置，允許 .git 目錄與工作目錄分離。
	 * 常與 GIT_DIR 搭配使用於裸儲存庫或分離式佈署場景。
	 */
	GIT_WORK_TREE?: string

	/**
	 * 索引檔案（暫存區）的路徑
	 *
	 * 用於指定暫存區檔案的自訂位置，預設為 .git/index。
	 */
	GIT_INDEX_FILE?: string

	/**
	 * 物件資料庫目錄
	 *
	 * 指定 Git 物件（blob、tree、commit）的儲存目錄。
	 * 預設為 .git/objects，用於自訂物件儲存位置。
	 */
	GIT_OBJECT_DIRECTORY?: string

	/**
	 * 替代物件資料庫目錄清單
	 *
	 * 以分號（Windows）或冒號（Unix）分隔的目錄清單，
	 * 用於指定額外的物件搜尋路徑。常見於子模組或物件共享場景。
	 */
	GIT_ALTERNATE_OBJECT_DIRECTORIES?: string

	/** ==================== Pathspecs（路徑規格） ==================== */

	/**
	 * 啟用 Glob 路徑規格
	 *
	 * 設定後，路徑規格中的 *, ?, [] 等字元會被解釋為 glob 模式。
	 * 例如：*.txt 會匹配所有 .txt 檔案。
	 */
	GIT_GLOB_PATHSPECS?: string

	/**
	 * 停用 Glob 路徑規格
	 *
	 * 設定後，路徑規格中的特殊字元會被視為字面值，而非 glob 模式。
	 * 用於處理包含 *, ? 等特殊字元的檔名。
	 */
	GIT_NOGLOB_PATHSPEC?: string

	/**
	 * 啟用字面值路徑規格
	 *
	 * 設定後，所有路徑規格都會被視為字面值，不會進行任何模式匹配。
	 * 優先於 GIT_GLOB_PATHSPECS 和 GIT_NOGLOB_PATHSPEC。
	 */
	GIT_LITERAL_PATHSPECS?: string

	/**
	 * 啟用不區分大小寫的路徑規格
	 *
	 * 設定後，路徑匹配時忽略大小寫差異。
	 * 例如：README.md 會匹配 readme.md、Readme.MD 等。
	 */
	GIT_ICASE_PATHSPECS?: string

	/** ==================== Committing（提交相關） ==================== */

	/**
	 * 提交作者名稱
	 *
	 * 覆蓋 user.name 設定，指定當前提交的作者名稱。
	 */
	GIT_AUTHOR_NAME?: string

	/**
	 * 提交作者電子郵件
	 *
	 * 覆蓋 user.email 設定，指定當前提交的作者電子郵件。
	 */
	GIT_AUTHOR_EMAIL?: string

	/**
	 * 提交作者日期
	 *
	 * 指定提交的作者日期，格式為 Unix 時間戳或 ISO 8601 格式。
	 * 用於覆寫或修訂歷史提交的日期。
	 */
	GIT_AUTHOR_DATE?: string

	/**
	 * 提交者名稱
	 *
	 * 指定實際執行提交操作的人員名稱。
	 * 與作者名稱不同，提交者是實際執行 git commit 的人。
	 */
	GIT_COMMITTER_NAME?: string

	/**
	 * 提交者電子郵件
	 *
	 * 指定實際執行提交操作的人員電子郵件。
	 */
	GIT_COMMITTER_EMAIL?: string

	/**
	 * 提交者日期
	 *
	 * 指定實際執行提交操作的日期。
	 * 與作者日期不同，這是提交動作實際發生的時間。
	 */
	GIT_COMMITTER_DATE?: string

	/**
	 * 預設電子郵件地址
	 *
	 * 當 user.email 和 GIT_AUTHOR_EMAIL 都未設定時的備用電子郵件。
	 */
	EMAIL?: string

	/** ==================== Networking（網路相關） ==================== */

	/**
	 * 啟用 cURL 詳細輸出
	 *
	 * 設定後，Git 會顯示所有 HTTP/HTTPS 請求的詳細資訊，
	 * 用於診斷網路連線問題。
	 */
	GIT_CURL_VERBOSE?: string

	/**
	 * 停用 SSL 憑證驗證
	 *
	 * ⚠️ 安全風險：僅用於開發或測試環境。
	 * 設定後，Git 不會驗證 HTTPS 連線的 SSL 憑證。
	 */
	GIT_SSL_NO_VERIFY?: string

	/**
	 * HTTP 低速限制（位元組/秒）
	 *
	 * 與 GIT_HTTP_LOW_SPEED_TIME 搭配使用，當傳輸速度低於此值
	 * 且持續時間超過設定值時，Git 會中止連線。
	 */
	GIT_HTTP_LOW_SPEED_LIMIT?: string

	/**
	 * HTTP 低速限制時間（秒）
	 *
	 * 與 GIT_HTTP_LOW_SPEED_LIMIT 搭配使用，定義觸發中止的持續時間。
	 */
	GIT_HTTP_LOW_SPEED_TIME?: string

	/**
	 * HTTP 使用者代理字串
	 *
	 * 自訂 Git HTTP 請求的 User-Agent 標頭。
	 * 用於識別請求來源或繞過某些伺服器的限制。
	 */
	GIT_HTTP_USER_AGENT?: string

	/** ==================== Diffing and Merging（差異比較與合併） ==================== */

	/**
	 * 差異比較選項
	 *
	 * 傳遞給 diff 程式的額外參數。
	 * 例如：設定 -U0 可顯示零行上下文。
	 */
	GIT_DIFF_OPTS?: string

	/**
	 * 外部差異比較程式
	 *
	 * 指定用於顯示差異的自訂程式，取代內建的 diff 輸出。
	 * 程式會接收兩個檔案路徑作為參數。
	 */
	GIT_EXTERNAL_DIFF?: string

	/**
	 * 差異比較路徑計數器
	 *
	 * 內部使用，表示當前正在比較的檔案序號（從 1 開始）。
	 */
	GIT_DIFF_PATH_COUNTER?: string

	/**
	 * 差異比較路徑總數
	 *
	 * 內部使用，表示本次差異比較涉及的檔案總數。
	 */
	GIT_DIFF_PATH_TOTAL?: string

	/**
	 * 合併詳細程度
	 *
	 * 控制合併過程中的輸出詳細程度（0-5）。
	 * 數值越高，輸出越詳細。預設為 2。
	 */
	GIT_MERGE_VERBOSITY?: string

	/** ==================== Debugging（除錯相關） ==================== */

	/**
	 * 啟用追蹤輸出
	 *
	 * 設定為 1 或 2 可啟用基本或詳細追蹤。
	 * 也可指定檔案路徑將追蹤輸出寫入檔案。
	 */
	GIT_TRACE?: string

	/**
	 * 啟用封包存取追蹤
	 *
	 * 追蹤 Git 物件資料庫的封包檔案存取操作，
	 * 用於診斷效能問題。
	 */
	GIT_TRACE_PACK_ACCESS?: string

	/**
	 * 啟用網路封包追蹤
	 *
	 * 追蹤所有網路通訊的封包內容，
	 * 用於診斷遠端儲存庫連線問題。
	 */
	GIT_TRACE_PACKET?: string

	/**
	 * 啟用效能追蹤
	 *
	 * 顯示各操作的執行時間，用於效能分析和瓶頸定位。
	 */
	GIT_TRACE_PERFORMANCE?: string

	/**
	 * 啟用初始化追蹤
	 *
	 * 追蹤 Git 初始化過程，包括設定檔讀取和環境偵測。
	 * 用於診斷 Git 啟動問題。
	 */
	GIT_TRACE_SETUP?: string

	/** ==================== Miscellaneous（其他） ==================== */

	/**
	 * SSH 程式路徑
	 *
	 * 指定用於 SSH 連線的程式路徑，預設為 ssh。
	 * 可用於指定自訂 SSH 用戶端或傳遞額外參數。
	 */
	GIT_SSH?: string

	/**
	 * 密碼詢問程式
	 *
	 * 指定用於詢問使用者名稱和密碼的程式。
	 * 當 Git 需要認證但無法使用終端互動時使用。
	 */
	GIT_ASKPASS?: string

	/**
	 * Git 命名空間
	 *
	 * 用於隔離同一儲存庫內的 refs，常見於伺服器端。
	 * 例如：多個使用者共享同一個物理儲存庫但有不同的 refs。
	 */
	GIT_NAMESPACE?: string

	/**
	 * 停用輸出緩衝
	 *
	 * 設定為 1 時，Git 會立即輸出而非緩衝。
	 * 用於管道處理或即時顯示場景。
	 */
	GIT_FLUSH?: string

	/**
	 * Reflog 動作描述
	 *
	 * 自訂 reflog 中顯示的動作描述。
	 * 用於標識自動化腳本或工具執行的操作。
	 */
	GIT_REFLOG_ACTION?: string
}

/**
 * 擴充 NodeJS.ProcessEnv 介面以包含 Git 環境變數
 *
 * 透過全域宣告擴充，讓 TypeScript 在存取 process.env 時
 * 能獲得 Git 環境變數的型別提示。
 */
declare global
{
	namespace NodeJS
	{
		interface ProcessEnv extends IGitEnv
		{

		}
	}
}

/**
 * 取得指定的 Git 環境變數值
 *
 * 此函式提供型別安全的 Git 環境變數存取方式。
 * 可選擇傳入自訂的環境物件，方便測試或模擬場景。
 *
 * @param key - Git 環境變數名稱
 * @param env - 可選的環境物件，預設使用 process.env
 * @returns 環境變數值，若不存在則回傳 undefined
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
export function getGitEnv(key: keyof IGitEnv, env?: Record<string, string>)
{
	return (env ?? process.env)[key]
}

export default getGitEnv
