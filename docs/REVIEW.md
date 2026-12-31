# 產品評審報告 — `uk-section21-notice`（UK Notice to Quit Generator）

- **評審日期**：2026-12-27（多觀點產品評審團 2.0 · 批次 B6-B）
- **綜合評分**：**87 / 100**（🟡 堪用待打磨｜法規深度極佳，建議改善下拉文字截斷、手機頂列與補 R105）
- **地區與版本**：`data-region="GB"`（硬法規地區限定，UI `en-GB`、`v001 · Beta`）

## 五維評分

| 構面 | 分數 | 評語 |
|---|---:|---|
| 價值與痛點契合 | 94 | 緊跟 2026-05-01 Renters' Rights Act 廢止 Section 21 新制，並實作 *Dodds v Walker* 與 *Crate v Miller* 判例提醒 |
| 視覺品味與克制 | 88 | 暖紙雙欄清晰、合規清單勾選直覺，但原生 `<select>` 選項文字過長被截斷略損精緻度 |
| 跨端版面與實機體驗 | 84 | 桌機與手機零重疊零溢位；但桌機 `Hand / agreed email (same d...` 與手機兩處下拉文字明顯截斷，且手機頂列 `GB` 與 `?` 換排（`hdrH=84`） |
| 技術體質與離線隱私 | 88 | 純 UTC 曆法計算、分享連結不夾帶個資、零錯誤零 CDN，缺 R105 `!important`（live `hidViol=0`） |
| 雙導流與規範合規 | 92 | `#otherApps` 放「？」底部、`#shareBtn` 放主頁結果區，合規 |

## 底線核查（R105 / R110 / R042）
- **R105**：⚠️ 缺全域 `[hidden] { display: none !important; }`（實機 `hidViol=0`）。
- **R110 / R042**：✅ `#otherApps` 僅放「？」底部，`#shareBtn` 放主頁操作列。
- **尊重 `KNOWLEDGE.md`**：尊重分享網址不夾帶姓名地址之隱私保護與英／威／蘇三地法規區分。

## 實機截圖觀察（Desktop 1280×800 / Mobile 390×844）
- **桌機**：左側退租日試算（`28 Feb 2027`）與右側 5 項房東合規檢核平衡清楚；`Delivery / service method` 下拉顯示被截成 `Hand / agreed email (same d`。
- **手機**：`Jurisdiction` 與 `Delivery / service method` 皆截字（`... (2 months, R`、`Hand / agreed en`）；頂列 `GB` + `?` 折至第二行。

## Top 3 高槓桿優化建議
1. **精簡下拉選項文案或單欄全寬顯示**：將 `Delivery / service method` 在手機改為全寬（不與 Date 併排）並精簡選項字數（如 `Hand / email (0d)`），消除截字。
2. **補齊 R105**：在 CSS 加入全域 `[hidden] { display: none !important; }`。
3. **收斂手機頂列**：將 `GB` 徽章與 `?` 維持與標題同列，節省頂部高度。
