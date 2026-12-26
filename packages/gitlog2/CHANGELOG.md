# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [7.0.1](https://github.com/bluelovers/ws-git-lazy/compare/gitlog2@7.0.0...gitlog2@7.0.1) (2026-12-26)



### 📌　Dependencies

* update deps ([4658546](https://github.com/bluelovers/ws-git-lazy/commit/4658546ef487d5e6bf57c012f39c3383745dfe7b))


# [7.0.0](https://github.com/bluelovers/ws-git-lazy/compare/gitlog2@6.0.3...gitlog2@7.0.0) (2026-12-26)


### BREAKING CHANGES

* **gitlog2:** 重構導出結構並移除 namespace 封裝



### 🐛　Bug Fixes

* **gitlog2:** 修正測試斷言中的提交索引偏移問題 ([de5d055](https://github.com/bluelovers/ws-git-lazy/commit/de5d055cc6a4faf7ff7564dc55b17db401e629e8))


### ✨　Features

* **gitlog2:** 新增執行期變數 (Runtime) 機制以提供除錯脈絡 ([1884c6e](https://github.com/bluelovers/ws-git-lazy/commit/1884c6e5753b7dfa2c2988b8c137163c9cb6d270))


### 📦　Code Refactoring

* **gitlog2:** 優化 async 函式以支援自定義回呼函數 ([97f3031](https://github.com/bluelovers/ws-git-lazy/commit/97f30310d6b0070435abe07981fb737ed10b4edd))
* **gitlog2:** 重構導出結構並移除 namespace 封裝 ([f289bd0](https://github.com/bluelovers/ws-git-lazy/commit/f289bd08b76fc6c86cac65a3c36ae9031e4cf27d))
* **gitlog2:** 重構測試邏輯與驗證機制 ([e69217f](https://github.com/bluelovers/ws-git-lazy/commit/e69217f235c66827dbd853e983db1343b74435bb))
* **gitlog2:** 優化測試檔案的路徑處理與函式命名 ([21ddf8d](https://github.com/bluelovers/ws-git-lazy/commit/21ddf8d85a2304ed76249137208d4c4109b147d1))
* **gitlog2:** 重構測試輔助函式以改用同步指令執行 ([d0269d2](https://github.com/bluelovers/ws-git-lazy/commit/d0269d24d3d837557e391e55fd41c945aeaf7af6))
* **gitlog2:** 簡化測試程式碼並封裝 gitlog 調用 ([62cc111](https://github.com/bluelovers/ws-git-lazy/commit/62cc111d163980a14a996fc6df70d81ef248350b))
* **gitlog2:** 將測試檔案從 JavaScript 遷移至 TypeScript ([131b2d6](https://github.com/bluelovers/ws-git-lazy/commit/131b2d68c3ccda306edb788ed65cfd2d868e46cb))
* **test:** 優化測試路徑管理與跨平台指令執行 ([1aa5b8a](https://github.com/bluelovers/ws-git-lazy/commit/1aa5b8aef2e89cfa66567f149cdb4e13181d3d3f))


### 📚　Documentation

* **gitlog2:** 優化程式碼註解並將開發文件改為繁體中文 ([7512fd7](https://github.com/bluelovers/ws-git-lazy/commit/7512fd7c531283d2143e4ebd53921dcbd56fadf3))
* **util:** 優化內部邏輯註解與程式碼說明 ([4109582](https://github.com/bluelovers/ws-git-lazy/commit/4109582b7f82f07bc480576906051c2e2bc3227d))


### 💎　Styles

* **gitlog2:** 修正測試檔案的程式碼格式與類型定義 ([fd2c053](https://github.com/bluelovers/ws-git-lazy/commit/fd2c0532c5913a97080eea78680cc18e7fd7b67b))


### 🚨　Tests

* **gitlog2:** 更新測試腳本以確保跨平台檔案修改行為 ([7e4e93a](https://github.com/bluelovers/ws-git-lazy/commit/7e4e93a78aa18f0d10ac1427f94e86d133f4c560))
* **gitlog2:** 使用 satisfies 關鍵字優化測試代碼類型檢查 ([8177082](https://github.com/bluelovers/ws-git-lazy/commit/8177082d8490dbc8cb3b1ca868434b4a6326d913))
* **gitlog2:** 在快照測試中增加結果長度驗證 ([8de4964](https://github.com/bluelovers/ws-git-lazy/commit/8de4964ba1e528587e1942c89ac8f259f7d35197))
* **gitlog2:** 引入快照測試機制以強化輸出驗證 ([cf21398](https://github.com/bluelovers/ws-git-lazy/commit/cf21398c4cf8e967b8c2fa21691e4af171d099cf))
* **gitlog2:** 改進測試環境管理與腳本執行機制 ([a6c78cb](https://github.com/bluelovers/ws-git-lazy/commit/a6c78cb4f0751c0cfd440fd868209f9f86798b69))
* **gitlog2:** 強化測試類型安全性 ([e922be1](https://github.com/bluelovers/ws-git-lazy/commit/e922be1124b3a62b3fd4b2f033278d05897c7e7b))
* **gitlog2:** 新增 cross-spawn-extra 並重構測試程式碼 ([3ea9233](https://github.com/bluelovers/ws-git-lazy/commit/3ea9233522b5c0d6a1b6e3219d0be3247fad0c55))


### 🛠　Build System

* update build ([e005c23](https://github.com/bluelovers/ws-git-lazy/commit/e005c231f74b6539a03eb1861e4c90cec0b0ab37))
* update build ([231a36b](https://github.com/bluelovers/ws-git-lazy/commit/231a36bd3efde868701a5a9324f86d18d82db574))
* update build ([d78b2ef](https://github.com/bluelovers/ws-git-lazy/commit/d78b2efac037341f690adad32eb6fa6c16948137))
* **gitlog2:** 升級開發依賴並強化類型定義與測試工具 ([5c1ece3](https://github.com/bluelovers/ws-git-lazy/commit/5c1ece3f0d6b8e5aa2f41f6dfb9b43016c469680))


### ♻️　Chores

* **build:** 更新腳本以使用 ynpx 並優化 package.json 配置 ([1b138c8](https://github.com/bluelovers/ws-git-lazy/commit/1b138c8fc4dce7d0e1e643a4cc5c7c63597be34e))
* **packages:** 更新測試指令以使用 node --run test:node ([74cee06](https://github.com/bluelovers/ws-git-lazy/commit/74cee0665ed0444dc98511f92cc8deb71af44f5d))


### 🔖　Miscellaneous

* . ([452ec92](https://github.com/bluelovers/ws-git-lazy/commit/452ec92ec5047a222fbffe7703ebfe5bcc4a5702))
* . ([31f6c7d](https://github.com/bluelovers/ws-git-lazy/commit/31f6c7d34985ce6a8b74a3bd62a73a6f8d2bb069))
* . ([5240191](https://github.com/bluelovers/ws-git-lazy/commit/52401911371c60ec3433bd6136a8e7619c90bee1))


## [6.0.3](https://github.com/bluelovers/ws-git-lazy/compare/gitlog2@6.0.2...gitlog2@6.0.3) (2026-08-29)



### 🔖　Miscellaneous

* . ([85fec52](https://github.com/bluelovers/ws-git-lazy/commit/85fec521ac726836cd5e231e01db133ac6c676df))



## [6.0.2](https://github.com/bluelovers/ws-git-lazy/compare/gitlog2@6.0.1...gitlog2@6.0.2) (2026-08-29)



### 🔖　Miscellaneous

* . ([d7dfad8](https://github.com/bluelovers/ws-git-lazy/commit/d7dfad86ded97c1e445437d0d8317498af9396e3))



## [6.0.1](https://github.com/bluelovers/ws-git-lazy/compare/gitlog2@5.0.35...gitlog2@6.0.1) (2026-08-29)


### BREAKING CHANGES

* **workspace:** migrate to pnpm and standardize package configurations



### 📦　Code Refactoring

* **workspace:** migrate to pnpm and standardize package configurations ([29ba32c](https://github.com/bluelovers/ws-git-lazy/commit/29ba32c7e61f69b66a353bd56239e37bbdbc1906))


### 🚨　Tests

* **workspace:** 建立中央化測試路徑管理機制 ([d53f659](https://github.com/bluelovers/ws-git-lazy/commit/d53f65900bf34f0f9d96abb3ff5389b9ea201313))


### 🛠　Build System

* **types:** 優化型別定義文件與增強 JSDoc 說明 ([8a16606](https://github.com/bluelovers/ws-git-lazy/commit/8a166067b160ca100c56a19b3995eab0d605d94a))


### ♻️　Chores

* **gitlog2:** update code comments, metadata and README ([fbc17c8](https://github.com/bluelovers/ws-git-lazy/commit/fbc17c82df2f14c01a4cbd31351d6af53a0bb7ba))
* **info:** update code comments, metadata and README ([fbc04b9](https://github.com/bluelovers/ws-git-lazy/commit/fbc04b9a4a9f9783c8f78ecd9b824e802c10b3c6))


### 🔖　Miscellaneous

* . ([b68bed0](https://github.com/bluelovers/ws-git-lazy/commit/b68bed06217e353699f133e89e03513c9caadf76))



# [6.0.0](https://github.com/bluelovers/ws-git-lazy/compare/gitlog2@5.0.35...gitlog2@6.0.0) (2026-08-29)


### BREAKING CHANGES

* **workspace:** migrate to pnpm and standardize package configurations



### 📦　Code Refactoring

* **workspace:** migrate to pnpm and standardize package configurations ([29ba32c](https://github.com/bluelovers/ws-git-lazy/commit/29ba32c7e61f69b66a353bd56239e37bbdbc1906))


### 🚨　Tests

* **workspace:** 建立中央化測試路徑管理機制 ([d53f659](https://github.com/bluelovers/ws-git-lazy/commit/d53f65900bf34f0f9d96abb3ff5389b9ea201313))


### 🛠　Build System

* **types:** 優化型別定義文件與增強 JSDoc 說明 ([8a16606](https://github.com/bluelovers/ws-git-lazy/commit/8a166067b160ca100c56a19b3995eab0d605d94a))


### ♻️　Chores

* **gitlog2:** update code comments, metadata and README ([fbc17c8](https://github.com/bluelovers/ws-git-lazy/commit/fbc17c82df2f14c01a4cbd31351d6af53a0bb7ba))
* **info:** update code comments, metadata and README ([fbc04b9](https://github.com/bluelovers/ws-git-lazy/commit/fbc04b9a4a9f9783c8f78ecd9b824e802c10b3c6))



## [5.0.35](https://github.com/bluelovers/ws-git-lazy/compare/gitlog2@5.0.34...gitlog2@5.0.35) (2024-03-09)



### 🔖　Miscellaneous

* . ([5022e05](https://github.com/bluelovers/ws-git-lazy/commit/5022e05b22e63da3420f6545f0e19a9d587caa8f))



## [5.0.34](https://github.com/bluelovers/ws-git-lazy/compare/gitlog2@5.0.33...gitlog2@5.0.34) (2024-03-09)


### BREAKING CHANGES

* update `cross-spawn-extra`



### 📌　Dependencies

* update `cross-spawn-extra` ([7c6738b](https://github.com/bluelovers/ws-git-lazy/commit/7c6738bae57dd640cbb75f5d3b5d6bdf5f3ddfce))



## [5.0.33](https://github.com/bluelovers/ws-git-lazy/compare/gitlog2@5.0.32...gitlog2@5.0.33) (2024-02-03)



### 🔖　Miscellaneous

* . ([9238d02](https://github.com/bluelovers/ws-git-lazy/commit/9238d02554878677995c902fc1f0a1d2788d6a90))



## [5.0.32](https://github.com/bluelovers/ws-git-lazy/compare/gitlog2@5.0.31...gitlog2@5.0.32) (2022-10-28)



### 📌　Dependencies

* update deps ([e5ef30b](https://github.com/bluelovers/ws-git-lazy/commit/e5ef30b98df91868dfb52ad66144ca00e33698fd))



## [5.0.31](https://github.com/bluelovers/ws-git-lazy/compare/gitlog2@5.0.30...gitlog2@5.0.31) (2022-10-01)



### 📌　Dependencies

* update deps ([5cb7394](https://github.com/bluelovers/ws-git-lazy/commit/5cb739437c77472bd6bc434ce55f845f4214f738))



## [5.0.30](https://github.com/bluelovers/ws-git-lazy/compare/gitlog2@5.0.29...gitlog2@5.0.30) (2022-09-30)



### 📚　Documentation

* update metadata ([8ec317a](https://github.com/bluelovers/ws-git-lazy/commit/8ec317aa3c7980d250ea96e1d97e3c303b4e3f6e))


### 📌　Dependencies

* update deps ([f331f47](https://github.com/bluelovers/ws-git-lazy/commit/f331f4791cdb6cf556ffb0a58b4d6aa2fde71f56))



## [5.0.29](https://github.com/bluelovers/ws-git-lazy/compare/gitlog2@5.0.28...gitlog2@5.0.29) (2022-08-27)



### 📦　Code Refactoring

* update configuration and import ([6a4d6d4](https://github.com/bluelovers/ws-git-lazy/commit/6a4d6d418dcf351e88a44dcb252269781820309a))



## [5.0.28](https://github.com/bluelovers/ws-git-lazy/compare/gitlog2@5.0.27...gitlog2@5.0.28) (2022-07-27)

**Note:** Version bump only for package gitlog2





## [5.0.27](https://github.com/bluelovers/ws-git-lazy/compare/gitlog2@5.0.26...gitlog2@5.0.27) (2022-07-26)

**Note:** Version bump only for package gitlog2





## [5.0.26](https://github.com/bluelovers/ws-git-lazy/compare/gitlog2@5.0.25...gitlog2@5.0.26) (2022-07-14)


### 📦　Code Refactoring

* { crossSpawnOutput, stripAnsi } ([287760c](https://github.com/bluelovers/ws-git-lazy/commit/287760c0cc6a540a6d7e2d561afeb9ba5d737d8f))





## [5.0.25](https://github.com/bluelovers/ws-git-lazy/compare/gitlog2@5.0.24...gitlog2@5.0.25) (2022-03-29)


### ♻️　Chores

* **deps:** update deps ([56694c4](https://github.com/bluelovers/ws-git-lazy/commit/56694c4145d5e106af6bf75bc85e501b9ff029ca))





## [5.0.24](https://github.com/bluelovers/ws-git-lazy/compare/gitlog2@5.0.23...gitlog2@5.0.24) (2022-02-21)

**Note:** Version bump only for package gitlog2





## [5.0.23](https://github.com/bluelovers/ws-git-lazy/compare/gitlog2@5.0.22...gitlog2@5.0.23) (2022-02-15)


### 🔖　Miscellaneous

* . ([0326985](https://github.com/bluelovers/ws-git-lazy/commit/0326985209ab8b7b05724d9abeae03b4bc44f1d8))





## [5.0.22](https://github.com/bluelovers/ws-git-lazy/compare/gitlog2@5.0.21...gitlog2@5.0.22) (2022-02-15)


### ✨　Features

* 防止 git ENOBUFS 錯誤 ([f7e9879](https://github.com/bluelovers/ws-git-lazy/commit/f7e9879571d498da83f432018e788e9ffd549003))


### ♻️　Chores

* **deps:** update deps ([6aae1e5](https://github.com/bluelovers/ws-git-lazy/commit/6aae1e528b3fcdccd0d8458b7f3fa1006727918e))





## [5.0.21](https://github.com/bluelovers/ws-git-lazy/compare/gitlog2@5.0.20...gitlog2@5.0.21) (2021-12-15)


### ♻️　Chores

* **deps:** update deps ([41555b0](https://github.com/bluelovers/ws-git-lazy/commit/41555b057f607358bfc81ef6cd0e4b087ef76fba))


### 🔖　Miscellaneous

* . ([098f4d7](https://github.com/bluelovers/ws-git-lazy/commit/098f4d705517f0efeef7ef5e9a15c0a16038bb4b))





## [5.0.20](https://github.com/bluelovers/ws-git-lazy/compare/gitlog2@5.0.19...gitlog2@5.0.20) (2021-08-29)


### ♻️　Chores

* **deps:** update deps ([be8add7](https://github.com/bluelovers/ws-git-lazy/commit/be8add78b800730f5056f777b1a94dcf329801ea))





## [5.0.19](https://github.com/bluelovers/ws-git-lazy/compare/gitlog2@5.0.18...gitlog2@5.0.19) (2021-07-20)


### 🐛　Bug Fixes

* _decamelize ([f91e88f](https://github.com/bluelovers/ws-git-lazy/commit/f91e88fc7e183302c0bad2b80f6ab1ad2f34713c))


### 🛠　Build System

* update .js ([c6f64c5](https://github.com/bluelovers/ws-git-lazy/commit/c6f64c52d8aafa63d2e4424bdc36192fe413733f))


### ♻️　Chores

* update deps and use tslib ([910fc69](https://github.com/bluelovers/ws-git-lazy/commit/910fc69537675a16bd0c27bf8d6878196eee51d6))





## [5.0.18](https://github.com/bluelovers/ws-git-lazy/compare/gitlog2@5.0.17...gitlog2@5.0.18) (2021-05-30)


### ♻️　Chores

* update deps ([bebf827](https://github.com/bluelovers/ws-git-lazy/commit/bebf827337a43b26600b329275000e43bc9707a7))





## [5.0.17](https://github.com/bluelovers/ws-git-lazy/compare/gitlog2@5.0.16...gitlog2@5.0.17) (2021-02-12)


### 🔖　Miscellaneous

* . ([5293608](https://github.com/bluelovers/ws-git-lazy/commit/529360849e1fb6e74278be035363614635572081))





## [5.0.16](https://github.com/bluelovers/ws-git-lazy/compare/gitlog2@5.0.15...gitlog2@5.0.16) (2021-02-12)


### ♻️　Chores

* **deps:** update deps ([b9c98eb](https://github.com/bluelovers/ws-git-lazy/commit/b9c98ebff556f7eb0e62dd8bb7889fd43e9698c4))





## [5.0.15](https://github.com/bluelovers/ws-git-lazy/compare/gitlog2@5.0.14...gitlog2@5.0.15) (2020-07-19)

**Note:** Version bump only for package gitlog2





## [5.0.14](https://github.com/bluelovers/ws-git-lazy/compare/gitlog2@5.0.13...gitlog2@5.0.14) (2020-07-01)


### 🔖　Miscellaneous

* . ([e64d7b6](https://github.com/bluelovers/ws-git-lazy/commit/e64d7b630e602b519955a36b77bdc0dd7de6d981))





## [5.0.13](https://github.com/bluelovers/ws-git-lazy/compare/gitlog2@5.0.12...gitlog2@5.0.13) (2020-06-15)


### ✨ Features

*  @git-lazy/clone-subdir ([a80832c](https://github.com/bluelovers/ws-git-lazy/commit/a80832c60115ebaacf21ed2f890c45888f0efadf))





## [5.0.12](https://github.com/bluelovers/ws-git-lazy/compare/gitlog2@5.0.11...gitlog2@5.0.12) (2020-06-10)

**Note:** Version bump only for package gitlog2





## [5.0.11](https://github.com/bluelovers/ws-git-lazy/compare/gitlog2@5.0.10...gitlog2@5.0.11) (2020-06-09)

**Note:** Version bump only for package gitlog2





## [5.0.10](https://github.com/bluelovers/ws-git-lazy/compare/gitlog2@5.0.9...gitlog2@5.0.10) (2020-06-08)

**Note:** Version bump only for package gitlog2





## [5.0.9](https://github.com/bluelovers/ws-git-lazy/compare/gitlog2@5.0.8...gitlog2@5.0.9) (2020-06-08)

**Note:** Version bump only for package gitlog2





## [5.0.8](https://github.com/bluelovers/ws-git-lazy/compare/gitlog2@5.0.7...gitlog2@5.0.8) (2020-06-08)

**Note:** Version bump only for package gitlog2





## [5.0.7](https://github.com/bluelovers/ws-git-lazy/compare/gitlog2@5.0.6...gitlog2@5.0.7) (2020-06-06)

**Note:** Version bump only for package gitlog2





## [5.0.6](https://github.com/bluelovers/ws-git-lazy/compare/gitlog2@5.0.5...gitlog2@5.0.6) (2020-06-05)

**Note:** Version bump only for package gitlog2





## [5.0.5](https://github.com/bluelovers/ws-git-lazy/compare/gitlog2@5.0.4...gitlog2@5.0.5) (2020-06-04)

**Note:** Version bump only for package gitlog2





## 5.0.4 (2020-06-04)


### Features

* update code / deps ([e68f215](https://github.com/bluelovers/ws-git-lazy/commit/e68f2152739a244f99da4d05c1ed27f283eccd37))
* update code / deps ([4e51ac9](https://github.com/bluelovers/ws-git-lazy/commit/4e51ac92473ecd9d855c0fdbe52530a1b9d4ca82))
