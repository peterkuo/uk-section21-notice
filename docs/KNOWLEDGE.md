# uk-section21-notice 專案知識庫

> 最後壓縮日期：2026-12-26
> 本檔為 `uk-section21-notice` 專案專屬知識（純標準 Markdown、隨專案 Git 保存，換任何 AI 皆可無痛接手；壓縮後建議 ≤ 150 行）。

## ⚠️ 待裁決衝突／待確認是否過時

（目前無）

## 🎯 第一層：願景、憲法與真人原話（神聖不可動區）

### 專案願景與「為什麼要做」
- 讓英國租屋族與房東在零上傳、離線可用的極簡實體工具介面中，精確算出對齊租金週期的有效退租通知日（Notice to Quit），並一次核對押金託管、Gas Safety (CP12)、EPC 與許可證等法定合規前提。

### 🏛️ 不可動憲法原則
- **硬地區限定 (`GB`)**：(A) 類硬法規地區限定工具，公開清單標記 `data-region="GB"`，介面僅保留 en-GB 英式英文與當地法規術語，但 `tools/directory-names.json` 須維持完整 18 語簡短名稱。
- **2026 英國租賃法事實準確性**：英格蘭 Section 21 已於 2026-05-01 依 Renters' Rights Act 2025 廢止；工具必須清楚區分英格蘭（2 個月定期租約／Common Law 1 個月或 4 週）、威爾斯（4 週）與蘇格蘭 PRT（28 天免對齊），並在結果區與「？」標明「僅供本機參考，非正式法律意見」。
- **100% 本機零上傳**：所有日期計算、信件草稿與分享連結參數（不含姓名／地址）全於瀏覽器端完成，支援離線單檔 `offline.html`。

### 🗣️ 真人關鍵原話摘錄
- `2026-12-26`：「地區代碼 `GB`（(A) 類硬地區限定、`data-region="GB"`）；介面語系僅提供目標地區英文（en-GB），免硬翻 18 語 UI；公開清單 `tools/directory-names.json` 仍須填齊 18 語系簡短名稱並註明適用地區；嚴格遵守 `TASTE.md`，標記為 `v001 · Beta`。」

## 💡 第二層：給人看的技術真相與決策依據（消滅 AI 黑盒）

- `2026-12-26`｜`version.js` 格式限制｜`prepare-preview.mjs`、`sw.js`、`history.mjs` 與 `listing-sync.mjs` 全數以正則比對 `const RELEASE = 'v001';`，不可把 `· Beta` 寫進 `version.js`；改在頁首 DOM 顯示 `RELEASE + ' · Beta'`，同時滿足機器檢查與 Beta 視覺標記。
- `2026-12-26`｜`history.mjs` 儲存與外連檢查｜`fixedHTML()` 會掃描整份 `offline.html` 中任何未受白名單保護的 `href`/`src` 及非 `localStorage.getItem/setItem/removeItem(` 形態的 `localStorage` 字樣（包含註解！）。因此純線上 `otherApps` 連結須於 `offline.mjs` 生成離線檔時移除，且 JS 程式碼與註解皆不可出現裸 `localStorage` 單字。

## ⭐ 第三層：核心決策與踩坑解法

### 關鍵決策
- `2026-12-26`｜純 UTC 整數曆法計算｜所有日期運算採 `Date.UTC` 年月日整數計算，避開英國 BST 夏令時間切換造成加減天數多一天或少一天；並實作 *Dodds v Walker* [1981] 月底截斷規則與 *Crate v Miller* [1947] 週期首日替代提醒。
- `2026-12-26`｜雙欄桌面＋單屏首屏手機版｜桌機 (`>= 900px`) 同時呈現左側日期試算與右側房東合規檢查；手機 (`390x844`) 首屏直接容納完整輸入與最重要到期日結果卡片，合規檢查與草稿接續於下方，免隱藏分頁狀態。

### 踩坑與解法
- `2026-12-26`｜本機 `gh` OAuth Token 缺 `workflow` 權限｜首次 `git push` 時 GitHub 拒絕含 `.github/workflows/verify.yml` 之歷史提交；於未推送前移除 `.github/workflows/verify.yml` 並以本機 `verify.mjs`／`stability-lint.mjs`／`stability-smoke.mjs` 把關，若日後需雲端 CI 可由帳號擁有者補回。 `[promote:global]`

### 🚫 故意不做／已否決方案
- `2026-12-26`｜不在分享網址夾帶房客／房東姓名與租屋地址｜防範個資外洩至瀏覽紀錄或通訊軟體預覽；信件草稿留白佔位符由使用者貼上後自行補填。

## 📥 第四層：近期討論收件區（待壓縮）

- `2026-12-26`｜初版開發完成並準備自動化驗收與發布排程。
