# uk-section21-notice 接手紀錄

## 目標、地區限定與核准例外

- **產品定位**：`UK Notice to Quit Generator`（副標 `UK Tenant Notice & Compliance Check`，slug：`uk-section21-notice`）。
- **地區分類**：**(A) 類硬法規／硬格式地區限定**，ISO 3166-1 alpha-2 代碼 **`GB`**（公開清單投遞與登記須標記 `data-region="GB"`）。
- **版本狀態**：**`v001 · Beta`**（`version.js` 維持 `const RELEASE = 'v001';`，頁首顯示 `v001 · Beta` 與純文字 `by TaiOne`）。
- **核准語系例外**：依 2026-12-26 方案 B 授權，Beta 期 App 本體 UI 僅提供目標地區英式英文（`en` / en-GB），免硬翻 18 語介面；`tools/directory-names.json` 已填齊全部 18 語系簡短名稱並附註適用地區（UK/GB），供 `webApps` 公關批次收錄。
- **裝置與隱私設定**：全裝置（行動優先＋桌機雙欄），100% 本機計算零上傳；URL hash（`#j=...&c=...&d=...&a=...&s=...&m=...`）僅保存規則、週期與日期參數，不含任何姓名或地址。

## 核心法規與計算規格（2026 年基準）

- **England — Assured Periodic（Renters' Rights Act 2025，2026-05-01 生效）**：
  - Section 21「無過失驅逐」已於 **2026-05-01** 在英格蘭正式廢止（舊案最後起訴寬限期亦已於 2026-07-31 屆滿），房東須改走 Section 8 法定事由；惟押金託管與處方資訊、燃氣安全證書 CP12、EPC 仍直接影響 Section 8 效力及最高 1×–3× 押金賠償／行政罰鍰。
  - 房客終止定期租約預設為 **2 個曆月**書面通知（依 *Dodds v Walker* [1981] 對應日規則，並對齊租金週期最後一日或依 *Crate v Miller* [1947] 對齊下一週期首日）。
- **England — Common Law / Excluded**：月租 1 個曆月，週／雙週／四週租為 4 週（28 天），對齊租金週期。
- **Wales — Standard Occupation Contract**：4 週（28 天），對齊租金週期。
- **Scotland — Private Residential Tenancy (PRT)**：28 天，可於任一日結束（免對齊租金週期）。
- **送達推定（Deemed Service）**：當日送達 +0、約定隔工作日 +1 工作日、First-class post +2 工作日（跳過週六日，並於說明註記國定假日與租約條款）。

## 預覽編號與離線建置

- 使用 `node tools/prepare-preview.mjs` 產生 `offline.html` 並維持 `v001`。
- `tools/offline.mjs` 已依 `publishing.md` 規範僅保留 `#feedback` 外部連結白名單，並於離線單檔移除純線上 `otherApps` 外部連結以符合 `history.mjs` 嚴格離線安檢。

## 測試、驗收與發布狀態

- **預覽版號**：`v001`（頁首顯示 `v001 · Beta`，`version.js` 維持 `const RELEASE = 'v001';`）
- **自動化驗收（2026-12-26）**：
  - `node tools/prepare-preview.mjs`：通過（`v001`，`offline.html` 同步完成）
  - `node --test tools/verify.mjs`：19/19 PASS（0 fail、0 skip，含 UK 租期對齊計算、離線單檔、SW 快取隔離、GoatCounter 與孤兒控件檢查）
  - `node ..\webapp-kit\tools\stability-lint.mjs uk-section21-notice --strict`：PASS（0 error、0 warn）
  - `node ..\webapp-kit\tools\stability-smoke.mjs uk-section21-notice`：PASS（5/5 gates）
  - Headless Edge CDP 幾何與互動檢查（`1280x800` 桌機 + `390x844` 手機 + `file://offline.html`）：0 水平溢位、0 裁切遮擋、全可見按鈕 hit-test 通過且手機觸控 ≥ 44×44px、Reset Undo 與離線模式切換通過
- **GitHub 儲存庫與 Pages**：`peterkuo/uk-section21-notice`（public，`main` 根目錄部署，正式網址 `https://peterkuo.github.io/uk-section21-notice/`；已移除 `.github/workflows/verify.yml` 因本機 `gh` OAuth 權限未含 `workflow` scope）。
- **線上部署與投遞狀態（2026-12-26）**：
  - GitHub Pages 部署 `8857744955` 狀態 `success`，`node tools/smoke.mjs --url https://peterkuo.github.io/uk-section21-notice/` 回報 `PASS pages-smoke`（`v001`, `index/version/offline 200`）。
  - `publish-app.mjs uk-section21-notice --publish --queue` 已將本案投遞至 `webApps` 公關佇列（`directory_queue` `id: 208`，`status: pending`），標註為 (A) 類硬地區限定 `data-region="GB"` 與 `Beta` 標籤。
  - Local 清單 `catalog.mjs --add` 當下因 `@catalog` 鎖正被 `node 13448` 持有而逾時未取鎖（不影響正式站與 `webApps` 佇列），待 `@catalog` 釋放後可再執行 `node tools/catalog.mjs --add uk-section21-notice "UK Notice to Quit"` 補登。
- **待實機驗收項目**：iPhone / iPad Safari「加入主畫面」圖示與安全區頂端間距、Android Chrome 安裝與離線重開。

- 2026-12-27 (v002): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。
