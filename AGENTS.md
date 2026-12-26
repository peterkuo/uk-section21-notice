# uk-section21-notice 專案規則

此為獨立的 GitHub Pages Web App。先讀全域指示指定的共用庫，或相鄰的 ../webapp-kit/AGENTS.md 及其共用章節。無法存取時，讀 [完整規則快照](docs/WEBAPP-RULES.md)。本專案的具體例外優先。用繁體中文溝通。

- 每次施工先依共用開工流程檢查規範更新。已登記時從共用庫執行 `node tools/audit.mjs changes uk-section21-notice`，核對收件匣和適用範圍。無可靠基準時重讀完整原文。再按固定順序查本專案的 `README.md`、`docs/HANDOFF.md`、`docs/KNOWLEDGE.md`（**必先完整讀完第一層「願景／憲法／真人原話」與第二層「給人看的技術真相」，絕不擅改真人原話與憲法**）、`docs/RIGHTS.md` 和 Git 工作區；預設嚴格隔離不讀其他專案。保留既有修改。討論定案、出現隱性技術取捨、解坑或換題時依共用庫 `docs/KNOWLEDGE.md` 自動記錄重點並定期壓縮；使用者說「`收尾`」時依共用庫標準收尾 SOP 一次完成交接、知識更新、未提交盤點、釋鎖與共通規範建議。新偏好依共用流程維護，不在多個專案重複改寫。
- App 交付內容修改後先核對 `origin/main`，第一次預覽前執行 `node tools/prepare-preview.mjs` 編下一版並建置單檔，再跑 `node --test tools/verify.mjs`、共用庫 `stability-lint.mjs uk-section21-notice` 與 `stability-smoke.mjs uk-section21-notice`，確認離線檔與來源同步。用 `node tools/preview.mjs` 預覽。

## 本專案特有需求與地區限定例外

- **地區分類（(A) 類硬法規／硬格式地區限定）**：
  - ISO 3166-1 alpha-2 地區代碼：**`GB`**（公開清單 `webApps` 必須標記 `data-region="GB"`）。
  - 適用範圍：英國（United Kingdom — 涵蓋 England Renters' Rights Act 2025 自 2026-05-01 生效、England Common Law / Excluded、Wales Renting Homes Act 2016、Scotland Private Residential Tenancy 2016）。
- **介面語系例外（Beta 期單語 en-GB）**：
  - 依產品規格核准：App 本體 UI 與法律說明僅提供目標地區英式英文（`en` / en-GB 拼字與英國租賃法規術語），免硬翻 18 語介面；`tools/directory-names.json` 仍維持完整 18 語系簡短名稱並註明適用地區（UK/GB），供公關 `webApps` 批次收錄。
- **Beta 發表標記**：
  - 現行版本於頁首版號旁顯示低調的 **`v001 · Beta`**（`version.js` 維持 `const RELEASE = 'v001';` 以相容自動化工具）；未來轉正前須通過 `PERSONA-QA.md` 5 角色黑盒驗貨。
- **隱私與免責底線**：
  - 100% 本機試算與草擬，零伺服器上傳；分享連結僅編碼規則／日期／週期參數（`#j=...&c=...&d=...&a=...&s=...&m=...`），嚴禁夾帶人名、地址或聯絡資訊。
  - 結果區與「？」說明頁須明示「僅供本機試算參考，非正式法律意見」及所依據法規與 2026 年生效常數來源。
