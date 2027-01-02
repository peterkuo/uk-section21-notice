'use strict';

const messages = {
  en: {
    title: 'UK Section 21 Abolition & Section 8 Notice Checker (2026)',
    skipToMain: 'Skip to checker',
    appName: 'UK Notice Checker 2026',
    appSub: "England Renters' Rights Act 2025 · Sec 21 Abolished 1 May 2026 · Sec 8 (4m/12m)",
    langLabel: 'Language',
    offlineSave: 'Offline version',
    offlineTitle: 'Download standalone offline HTML file',
    about: 'About',
    close: 'Close',
    lawBadge: 'England (Eff. 1 May 2026) · Sec 21 Abolished · Sec 8 Grd 1/1A: 4m Notice & 12m Protected · Tenant NTQ: 2m',
    msStatus: 'Validity',
    msNotice: 'Notice',
    msProtected: 'Protected',
    inputsHeading: 'Notice Type & Tenancy Details (2026)',
    resetBtn: 'Reset',
    presetS21: 'Sec 21 (1 May)',
    presetS8Valid: 'Sec 8 1A (14m)',
    presetS8Blocked: 'Sec 8 1A (8m)',
    presetTenant: 'Tenant NTQ (2m)',
    lblNoticeType: 'Notice Type / Statutory Ground',
    optS21: 'Section 21 (Abolished)',
    optS81A: 'Sec 8 Ground 1A (Sale)',
    optS81: 'Sec 8 Ground 1 (Move In)',
    optNtq: 'Tenant Notice to Quit',
    hintNoticeType: "Section 21 no-fault notices are abolished from 1 May 2026; Ground 1/1A require 4 months' notice after 12 months.",
    lblServedDate: 'Notice Served Date (YYYY-MM-DD)',
    hintServedDate: 'Strict ISO date (YYYY-MM-DD). On or after 2026-05-01: Section 21 invalid & rolling periodic tenancy applies.',
    lblMonthsElapsed: 'Tenancy Months Elapsed',
    hintMonthsElapsed: 'Whole months since tenancy start (0 to 600). Section 8 Ground 1 & 1A are blocked if under 12 months.',
    lblDeposit: 'Tenancy Deposit Protected',
    optDepYes: 'Yes (Protected)',
    optDepNo: 'No (Unprotected)',
    hintDeposit: 'Protected in DPS/MyDeposits/TDS within 30 days & Prescribed Info served (or no deposit). Required for pre-May-2026 Sec 21.',
    lblCompliance: 'Gas Safety, EPC & How to Rent',
    optCompYes: 'Yes (All Served)',
    optCompNo: 'No (Missing Docs)',
    hintCompliance: 'Valid CP12 Gas Safety record, EPC (Band E+), and How to Rent guide served. Missing docs invalidate pre-May-2026 Sec 21.',
    saveToggle: 'Save settings in this browser',
    clearSaved: 'Clear saved data',
    confirmClear: 'Confirm clear?',
    cancelBtn: 'Cancel',
    resultsHeading: 'Statutory Validity & Notice Result',
    copyBtn: 'Copy',
    csvBtn: 'Export CSV',
    shareBtn: 'Share',
    printBtn: 'Print A4',
    kpiValid: 'Statutory Validity',
    kpiNotice: 'Required Notice Period',
    kpiProtected: 'Protected Period Left',
    kpiRegime: 'Tenancy Regime',
    breakdownHeading: "England Renters' Rights Act 2025 Breakdown",
    rowType: 'Selected Notice Type',
    rowServed: 'Notice Served Date',
    rowRegime: 'Tenancy Structure (1 May 2026 Rule)',
    rowS21Status: 'Section 21 Abolition Check',
    rowValid: 'Notice Validity Verdict',
    rowNotice: 'Minimum Statutory Notice',
    rowProtected: '12-Month Protected Period Remaining',
    rowEarliestEnd: 'Earliest Expiry Date (UTC)',
    valValid: 'Valid',
    valInvalid: 'Invalid',
    valAbolished: 'Abolished',
    valAbolishedShort: 'Abolished',
    valNotAbolished: 'Not triggered',
    valRegimePeriodic: 'Rolling Periodic',
    valRegimePre: 'Pre-May 2026 AST',
    stAbolished: "Invalid: Section 21 no-fault evictions are abolished in England from 1 May 2026 under the Renters' Rights Act 2025. Use a valid Section 8 ground instead.",
    stInvalidDeposit: 'Invalid pre-May 2026 Section 21: tenancy deposit is unprotected or Prescribed Information was not served.',
    stInvalidCompliance: 'Invalid pre-May 2026 Section 21: required Gas Safety (CP12), EPC (Band E+), or How to Rent guide is missing.',
    stValidPreS21: 'Valid pre-abolition Section 21 (served before 1 May 2026): minimum 2 calendar months notice applies.',
    stBlockedProtected: 'Invalid / Blocked: Section 8 Ground 1 and Ground 1A cannot take effect during the first 12 months of a tenancy.',
    stValidS8: "Valid Section 8 Ground 1 / 1A: 12-month protected period passed; minimum 4 calendar months' notice required.",
    stValidTenant: "Valid Tenant Notice to Quit: under England's rolling periodic tenancy regime, tenants give 2 calendar months' notice from day 1.",
    errInvalidInput: 'Check the highlighted input (date must be YYYY-MM-DD; months must be integer 0–600).',
    sourcesHeading: '2026 England Statutory Basis & Scope',
    caveatText: "For local calculation and reference only — not formal legal advice. Covers England's Renters' Rights Act 2025 (Section 21 abolition & rolling periodic tenancies effective 1 May 2026, Section 8 Ground 1 & 1A 4-month notice / 12-month protected period, and Tenant 2-month Notice to Quit). Wales, Scotland, and Northern Ireland have separate housing laws.",
    aboutBody: "100% client-side offline checker for England's Renters' Rights Act 2025 (effective 1 May 2026): Section 21 abolition validation, pre-abolition deposit & compliance checks, Section 8 Ground 1 / Ground 1A 4-month notice & 12-month protected period, and Tenant 2-month Notice to Quit. Zero data leaves your device.",
    manualCopyLabel: 'Clipboard blocked — select and copy text below:',
    copied: 'Summary copied.',
    shared: 'Link copied.',
    copyFailed: 'Manual copy box opened.',
    csvDone: 'CSV exported.',
    undoNotice: 'Change can be undone.',
    undoBtn: 'Undo',
    browserUpdates: 'Automatic online updates',
    checkUpdate: 'Check for updates',
    checking: 'Checking…',
    latest: 'Up to date',
    updated: 'New version ready',
    updateFailed: 'Update check failed',
    conflictNotice: 'Saved data changed in another tab.',
    reloadLatest: 'Reload',
    overwriteSaved: 'Overwrite',
    corruptNotice: 'Corrupt local data detected.',
    recoverDefaults: 'Recover',
    clearCorruptOnly: 'Clear storage',
    resetInputsToo: 'Clear & reset inputs',
    clearFailedNotice: 'Could not clear browser storage.',
    retryClear: 'Retry',
    shareApp: "Share this app"
  },
  'zh-TW': {
    title: '英國 Section 21 廢止與 Section 8 通知檢核器（2026）',
    skipToMain: '跳至檢核器',
    appName: '英國租屋通知檢核 2026',
    appSub: '英格蘭 Renters\' Rights Act 2025 · 2026-05-01 廢止 Sec 21 · Sec 8（4 個月／12 個月）',
    langLabel: '語言',
    offlineSave: '離線版本',
    offlineTitle: '下載可完全離線使用的單檔 HTML',
    about: '關於',
    close: '關閉',
    lawBadge: '英格蘭（2026-05-01 生效）· 廢止 Sec 21 · Sec 8 Grd 1/1A：4 個月通知與 12 個月保護期 · 房客 NTQ：2 個月',
    msStatus: '通知效力',
    msNotice: '法定通知期',
    msProtected: '保護期剩餘',
    inputsHeading: '通知類型與租期條件（2026）',
    resetBtn: '重設',
    presetS21: 'Sec 21（5/1 廢止）',
    presetS8Valid: 'Sec 8 1A（14 月）',
    presetS8Blocked: 'Sec 8 1A（8 月）',
    presetTenant: '房客退租（2 月）',
    lblNoticeType: '通知類型／法定事由',
    optS21: 'Section 21（已廢止）',
    optS81A: 'Sec 8 Ground 1A（出售）',
    optS81: 'Sec 8 Ground 1（自住）',
    optNtq: '房客退租通知（NTQ）',
    hintNoticeType: '2026 年 5 月 1 日起英格蘭廢止 Section 21 無過失驅逐；Ground 1／1A 須滿 12 個月且提前 4 個月通知。',
    lblServedDate: '通知送達日期（YYYY-MM-DD）',
    hintServedDate: '嚴格 ISO 日期（YYYY-MM-DD）。2026-05-01 起 Section 21 無效並全面轉為滾動定期租約。',
    lblMonthsElapsed: '已承租月數',
    hintMonthsElapsed: '自起租日起算之完整月數（0 至 600）。未滿 12 個月不得適用 Section 8 Ground 1／1A。',
    lblDeposit: '押金是否依法託管',
    optDepYes: '是（已依法託管）',
    optDepNo: '否（未託管）',
    hintDeposit: '須於 30 日內託管於 DPS／MyDeposits／TDS 並送達規定資訊（或未收押金）；2026-05-01 前 Sec 21 必備。',
    lblCompliance: '燃氣安檢、EPC 與租屋指南',
    optCompYes: '是（均已送達）',
    optCompNo: '否（缺少文件）',
    hintCompliance: '須提供有效 CP12 燃氣安檢、EPC（E 級以上）與 How to Rent 指南；缺件使 2026-05-01 前 Sec 21 無效。',
    saveToggle: '在此瀏覽器保存設定',
    clearSaved: '清除保存資料',
    confirmClear: '確認清除？',
    cancelBtn: '取消',
    resultsHeading: '法定效力與通知期結果',
    copyBtn: '複製',
    csvBtn: '匯出 CSV',
    shareBtn: '分享',
    printBtn: '列印 A4',
    kpiValid: '法定效力',
    kpiNotice: '最低法定通知期',
    kpiProtected: '受保護期剩餘',
    kpiRegime: '租約制度',
    breakdownHeading: '英格蘭 Renters\' Rights Act 2025 檢核明細',
    rowType: '通知類型',
    rowServed: '通知送達日期',
    rowRegime: '租約結構（2026-05-01 規則）',
    rowS21Status: 'Section 21 廢止檢核',
    rowValid: '通知效力判定',
    rowNotice: '最低法定通知期',
    rowProtected: '12 個月受保護期剩餘',
    rowEarliestEnd: '最早屆滿日期（UTC）',
    valValid: '有效',
    valInvalid: '無效',
    valAbolished: '已廢止',
    valAbolishedShort: '已廢止',
    valNotAbolished: '未觸發',
    valRegimePeriodic: '滾動定期租約',
    valRegimePre: '2026-05-01 前 AST',
    stAbolished: '無效：英格蘭依 Renters\' Rights Act 2025 自 2026 年 5 月 1 日起全面廢止 Section 21 無過失驅逐，房東須改用合法 Section 8 事由。',
    stInvalidDeposit: '無效（2026-05-01 前 Section 21）：押金未依法託管或未送達規定資訊。',
    stInvalidCompliance: '無效（2026-05-01 前 Section 21）：缺少必要之燃氣安檢（CP12）、EPC（E 級以上）或 How to Rent 指南。',
    stValidPreS21: '有效（廢止前 Section 21，於 2026-05-01 前送達且合規）：適用最低 2 個月法定通知期。',
    stBlockedProtected: '無效／受保護期阻擋：Section 8 Ground 1 與 Ground 1A 不得於租約前 12 個月內生效。',
    stValidS8: '有效（Section 8 Ground 1／1A）：已滿 12 個月受保護期，須給予至少 4 個月法定通知期。',
    stValidTenant: '有效（房客退租通知 NTQ）：依英格蘭滾動定期租約制度，房客自第 1 天起即可提前 2 個月書面通知退租。',
    errInvalidInput: '請檢查標示欄位（日期須為 YYYY-MM-DD；月數須為 0–600 整數）。',
    sourcesHeading: '2026 英格蘭法規依據與適用範圍',
    caveatText: '僅供本機試算與參考，不構成正式法律意見。涵蓋英格蘭 Renters\' Rights Act 2025（2026-05-01 廢止 Section 21 並轉為滾動定期租約、Section 8 Ground 1／1A 須 4 個月通知與 12 個月受保護期、房客 2 個月退租通知）。威爾斯、蘇格蘭與北愛爾蘭適用各自獨立住宅法規。',
    aboutBody: '100% 瀏覽器本機離線運作之英格蘭 Renters\' Rights Act 2025 通知檢核器，涵蓋 Section 21 廢止驗證、廢止前押金與合規檢核、Section 8 Ground 1／1A（4 個月通知與 12 個月保護期）及房客 2 個月退租通知。不傳送任何資料。',
    manualCopyLabel: '剪貼簿受阻 — 請手動選取並複製下方文字：',
    copied: '已複製摘要。',
    shared: '已複製連結。',
    copyFailed: '已開啟手動複製區。',
    csvDone: '已匯出 CSV。',
    undoNotice: '可還原剛才的變更。',
    undoBtn: '還原',
    browserUpdates: '線上自動更新',
    checkUpdate: '檢查更新',
    checking: '檢查中…',
    latest: '已是最新版本',
    updated: '新版本已就緒',
    updateFailed: '檢查更新失敗',
    conflictNotice: '偵測到其他分頁修改了已保存資料。',
    reloadLatest: '重新載入',
    overwriteSaved: '覆蓋保存',
    corruptNotice: '偵測到損毀的本機資料。',
    recoverDefaults: '修復',
    clearCorruptOnly: '僅清除資料',
    resetInputsToo: '清除並重設欄位',
    clearFailedNotice: '無法清除瀏覽器資料。',
    retryClear: '重試',
    shareApp: "分享這個 App"
  }
};

function detectLanguage(langs, fallback) {
  const list = Array.isArray(langs) && langs.length ? langs : (fallback ? [fallback] : []);
  for (const raw of list) {
    const lc = String(raw || '').toLowerCase();
    if (lc.startsWith('zh')) return 'zh-TW';
    if (lc.startsWith('en')) return 'en';
  }
  return 'en';
}


/* taione-brand-footer */
;(function(){
  var _b = {"en":{"author":"TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.","moreApps":"More apps by TaiOne ↗","feedback":"Report issue / suggestion / wish"},"zh-TW":{"author":"TaiOne，諧音「臺灣」。希望你喜歡這些小工具，也因此多喜歡臺灣一點。","moreApps":"查看 TaiOne 的其他應用程式 ↗","feedback":"回報問題／建議／敲碗"},"zh-CN":{"author":"TaiOne，谐音“台湾”。希望你喜欢这些小工具，也因此多喜欢台湾一点。","moreApps":"查看 TaiOne 的其他应用 ↗","feedback":"反馈问题／建议／许愿"},"ja":{"author":"TaiOne は「台湾」と響きが似ています。この小さなツールを気に入って、台湾のことも少し好きになってくれたらうれしいです。","moreApps":"TaiOne の他のアプリを見る ↗","feedback":"不具合報告・ご提案・リクエスト"},"ko":{"author":"TaiOne은 대만의 영어 이름인 Taiwan과 발음이 비슷해요. 이 작은 도구들이 마음에 드셨다면 대만도 조금 더 좋아해 주시면 좋겠어요.","moreApps":"TaiOne의 다른 앱 보기 ↗","feedback":"문제 신고 / 제안 / 새 앱 요청"},"es":{"author":"TaiOne suena a Taiwán. Si te gustan estas pequeñas herramientas, espero que también le tomes un poco más de cariño a Taiwán.","moreApps":"Más apps de TaiOne ↗","feedback":"Reportar problema / sugerencia / idea"},"pt":{"author":"TaiOne soa como Taiwan. Se você gostar destas pequenas ferramentas, espero que goste um pouquinho mais de Taiwan também.","moreApps":"Mais apps de TaiOne ↗","feedback":"Relatar problema / sugestão / ideia"},"fr":{"author":"TaiOne se prononce presque comme Taïwan. Si ces petits outils vous plaisent, j’espère qu’ils vous feront aimer Taïwan un peu plus.","moreApps":"Plus d’apps de TaiOne ↗","feedback":"Signaler un bug / suggestion / idée"},"de":{"author":"TaiOne klingt wie Taiwan. Wenn dir diese kleinen Helfer gefallen, hoffe ich, dass dir auch Taiwan ein wenig mehr ans Herz wächst.","moreApps":"Weitere Apps von TaiOne ↗","feedback":"Problem melden / Vorschlag / Wunsch"},"it":{"author":"TaiOne suona come Taiwan. Se questi piccoli strumenti ti piacciono, spero che ti facciano amare un po’ di più anche Taiwan.","moreApps":"Altre app di TaiOne ↗","feedback":"Segnala problema / suggerimento / idea"},"ru":{"author":"TaiOne созвучно слову «Тайвань». Надеюсь, если вам понравятся эти маленькие инструменты, Тайвань тоже станет вам чуточку ближе.","moreApps":"Другие приложения TaiOne ↗","feedback":"Сообщить о проблеме / идея / пожелание"},"tr":{"author":"TaiOne, Tayvan gibi okunuyor. Umarım bu küçük araçları beğenir ve Tayvan’ı da biraz daha seversiniz.","moreApps":"TaiOne’un diğer uygulamaları ↗","feedback":"Sorun bildir / öneri / yeni uygulama isteği"},"ar":{"author":"يُشبه نطق TaiOne اسم تايوان. إذا أعجبتك هذه الأدوات الصغيرة، فأتمنى أن تحبّ تايوان أكثر قليلًا أيضًا.","moreApps":"المزيد من تطبيقات TaiOne ↗","feedback":"الإبلاغ عن مشكلة / اقتراح / أمنية"},"hi":{"author":"TaiOne सुनने में ताइवान जैसा लगता है। उम्मीद है कि अगर आपको ये छोटे-छोटे टूल पसंद आएँ, तो ताइवान भी थोड़ा और प्यारा लगेगा।","moreApps":"TaiOne के अन्य ऐप ↗","feedback":"समस्या रिपोर्ट / सुझाव / नए ऐप का अनुरोध"},"bn":{"author":"TaiOne নামটি শুনতে তাইওয়ানের মতো। আশা করি এই ছোট ছোট টুলগুলো আপনার ভালো লাগলে তাইওয়ানকেও আরেকটু বেশি ভালো লাগবে।","moreApps":"TaiOne-এর অন্যান্য অ্যাপ ↗","feedback":"সমস্যা জানান / পরামর্শ / নতুন অ্যাপের অনুরোধ"},"id":{"author":"TaiOne terdengar seperti Taiwan. Jika Anda menyukai alat-alat kecil ini, semoga Anda juga makin menyukai Taiwan.","moreApps":"Aplikasi TaiOne lainnya ↗","feedback":"Laporkan masalah / saran / ide aplikasi"},"vi":{"author":"TaiOne nghe gần giống Taiwan, tên tiếng Anh của Đài Loan. Nếu bạn thích những công cụ nhỏ này, hy vọng bạn cũng sẽ yêu Đài Loan thêm một chút.","moreApps":"Ứng dụng khác của TaiOne ↗","feedback":"Báo lỗi / góp ý / đề xuất ứng dụng"},"th":{"author":"TaiOne ออกเสียงคล้ายกับคำว่าไต้หวัน ถ้าคุณชอบเครื่องมือเล็ก ๆ เหล่านี้ ก็หวังว่าคุณจะชอบไต้หวันมากขึ้นอีกนิดด้วย","moreApps":"แอปอื่น ๆ ของ TaiOne ↗","feedback":"แจ้งปัญหา / ข้อเสนอแนะ / ขอแอปใหม่"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _b[_k] || _b[_k.split('-')[0]] || _b.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.author) _add.author = _src.author;
      if (!_o.moreApps) _add.moreApps = _src.moreApps;
      if (!_o.feedback) _add.feedback = _src.feedback;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();


/* taione-share-result-i18n */
;(function(){
  var _sr = {"en":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-AU":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-CA":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-GB":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-NZ":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-SG":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-US":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"zh-TW":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-HK":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-CN":{"shareResult":"分享结果","shareCopied":"已复制试算结果与链接"},"ja":{"shareResult":"結果を共有","shareCopied":"試算結果とリンクをコピーしました"},"ko":{"shareResult":"결과 공유","shareCopied":"계산 결과와 링크를 복사했습니다"},"de":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-AT":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-CH":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"fr":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-BE":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CA":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CH":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"es":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"es-MX":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"pt":{"shareResult":"Partilhar resultado","shareCopied":"Resultado e link copiados"},"pt-BR":{"shareResult":"Compartilhar resultado","shareCopied":"Resultado e link copiados"},"it":{"shareResult":"Condividi risultato","shareCopied":"Risultato e link copiati"},"nl":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"nl-BE":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"sv":{"shareResult":"Dela resultat","shareCopied":"Resultat och länk kopierade"},"da":{"shareResult":"Del resultat","shareCopied":"Resultat og link kopieret"},"nb":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"no":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"pl":{"shareResult":"Udostępnij wynik","shareCopied":"Skopiowano wynik i link"},"ar":{"shareResult":"مشاركة النتيجة","shareCopied":"تم نسخ النتيجة والرابط"},"hi":{"shareResult":"परिणाम साझा करें","shareCopied":"परिणाम और लिंक कॉपी किए गए"},"id":{"shareResult":"Bagikan Hasil","shareCopied":"Hasil & tautan disalin"},"ms":{"shareResult":"Kongsi Hasil","shareCopied":"Hasil & pautan disalin"},"th":{"shareResult":"แชร์ผลลัพธ์","shareCopied":"คัดลอกผลลัพธ์และลิงก์แล้ว"},"vi":{"shareResult":"Chia sẻ kết quả","shareCopied":"Đã sao chép kết quả và liên kết"},"fil":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"tl":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"ru":{"shareResult":"Поделиться","shareCopied":"Результат и ссылка скопированы"},"tr":{"shareResult":"Sonucu Paylaş","shareCopied":"Sonuç ve bağlantı kopyalandı"},"bn":{"shareResult":"ফলাফল শেয়ার করুন","shareCopied":"ফলাফল ও লিঙ্ক কপি হয়েছে"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _sr[_k] || _sr[_k.split('-')[0]] || _sr.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.shareResult) _add.shareResult = _src.shareResult;
      if (!_o.shareCopied) _add.shareCopied = _src.shareCopied;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();

if (typeof module === 'object' && module.exports) {
  module.exports = { messages, detectLanguage };
}
