'use strict';

const el = id => document.getElementById(id);
const STORAGE_KEY = 'uk-section21-notice.state.v1';
const SCHEMA_VERSION = 1;
const DAY_MS = 86_400_000;

const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const toastUndo = el('toastUndo');
let toastTimer = 0;
let undoHandler = null;

function hideToast() {
  clearTimeout(toastTimer);
  toast.classList.remove('show');
  if (typeof toast.hidePopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
  }
  toastUndo.hidden = true;
  undoHandler = null;
}

function showToast(message, durationMs = 1800, onUndo = null) {
  if (!toast) return;
  clearTimeout(toastTimer);
  toastText.textContent = String(message ?? '');
  if (typeof onUndo === 'function') {
    undoHandler = onUndo;
    toastUndo.hidden = false;
  } else {
    undoHandler = null;
    toastUndo.hidden = true;
  }
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(hideToast, durationMs);
}

toastUndo.onclick = () => {
  const fn = undoHandler;
  hideToast();
  if (fn) fn();
};

// Error boundary recovery notice if an unexpected runtime error occurs
window.addEventListener('error', () => {
  showToast('Something went wrong. Try Reset to restore defaults.', 4000);
});
window.addEventListener('unhandledrejection', () => {
  showToast('An unexpected action failed. Check your inputs.', 3000);
});

// Pure UTC calendar date helpers (zero timezone/DST drift)
function pad2(n) {
  return String(n).padStart(2, '0');
}

function toISO(ms) {
  const d = new Date(ms);
  return `${d.getUTCFullYear()}-${pad2(d.getUTCMonth() + 1)}-${pad2(d.getUTCDate())}`;
}

function parseISO(iso) {
  if (typeof iso !== 'string') return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  if (mo < 1 || mo > 12 || d < 1 || d > 31) return null;
  const ms = Date.UTC(y, mo - 1, d);
  const check = new Date(ms);
  if (check.getUTCFullYear() !== y || check.getUTCMonth() !== mo - 1 || check.getUTCDate() !== d) {
    return null;
  }
  return ms;
}

function todayISO() {
  const now = new Date();
  return `${now.getFullYear()}-${pad2(now.getMonth() + 1)}-${pad2(now.getDate())}`;
}

function daysInMonth(year, month1) {
  return new Date(Date.UTC(year, month1, 0)).getUTCDate();
}

function makeClampedUTC(year, month1, day) {
  const d = Math.min(day, daysInMonth(year, month1));
  return Date.UTC(year, month1 - 1, d);
}

// House of Lords corresponding-date rule (Dodds v Walker [1981])
function addMonthsClamped(ms, months) {
  const d = new Date(ms);
  const y = d.getUTCFullYear();
  const m0 = d.getUTCMonth() + months;
  const targetY = y + Math.floor(m0 / 12);
  const targetM1 = ((m0 % 12) + 12) % 12 + 1;
  return makeClampedUTC(targetY, targetM1, d.getUTCDate());
}

function addWorkingDays(ms, count) {
  let cur = ms;
  let remaining = count;
  while (remaining > 0) {
    cur += DAY_MS;
    const wd = new Date(cur).getUTCDay();
    if (wd !== 0 && wd !== 6) remaining--;
  }
  return cur;
}

const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

function formatUKDate(ms) {
  const d = new Date(ms);
  return `${d.getUTCDate()} ${MONTHS_SHORT[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

function formatWeekday(ms) {
  return WEEKDAYS[new Date(ms).getUTCDay()];
}

const VALID_JURISDICTIONS = new Set(['england-rra', 'england-common', 'wales-rhwa', 'scotland-prt']);
const VALID_CYCLES = new Set(['monthly', 'weekly', 'fortnightly', 'four-weekly']);
const VALID_DELIVERIES = new Set(['same-day', 'next-day', 'first-class']);

function defaultState() {
  const today = todayISO();
  return {
    schemaVersion: SCHEMA_VERSION,
    jurisdiction: 'england-rra',
    rentCycle: 'monthly',
    rentDueDay: 1,
    rentAnchorDate: today,
    sentDate: today,
    deliveryMethod: 'same-day',
    checks: {
      deposit: true,
      gas: true,
      epc: true,
      eicr: true,
      licence: true
    }
  };
}

function sanitizeState(raw) {
  const base = defaultState();
  if (!raw || typeof raw !== 'object') return base;
  if (VALID_JURISDICTIONS.has(raw.jurisdiction)) base.jurisdiction = raw.jurisdiction;
  if (VALID_CYCLES.has(raw.rentCycle)) base.rentCycle = raw.rentCycle;
  const due = Number(raw.rentDueDay);
  if (Number.isInteger(due) && due >= 1 && due <= 31) base.rentDueDay = due;
  if (parseISO(raw.rentAnchorDate) !== null) base.rentAnchorDate = raw.rentAnchorDate;
  if (parseISO(raw.sentDate) !== null) base.sentDate = raw.sentDate;
  if (VALID_DELIVERIES.has(raw.deliveryMethod)) base.deliveryMethod = raw.deliveryMethod;
  if (raw.checks && typeof raw.checks === 'object') {
    for (const k of Object.keys(base.checks)) {
      if (typeof raw.checks[k] === 'boolean') base.checks[k] = raw.checks[k];
    }
  }
  return base;
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    return sanitizeState(JSON.parse(raw));
  } catch {
    return defaultState();
  }
}

function saveState(next) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota or private-mode failures gracefully.
  }
}

function applyHashParams(target) {
  if (!location.hash || location.hash.length < 2) return target;
  const params = new URLSearchParams(location.hash.slice(1));
  const candidate = { ...target };
  if (params.has('j') && VALID_JURISDICTIONS.has(params.get('j'))) candidate.jurisdiction = params.get('j');
  if (params.has('c') && VALID_CYCLES.has(params.get('c'))) candidate.rentCycle = params.get('c');
  if (params.has('d')) {
    const d = Number(params.get('d'));
    if (Number.isInteger(d) && d >= 1 && d <= 31) candidate.rentDueDay = d;
  }
  if (params.has('a') && parseISO(params.get('a')) !== null) candidate.rentAnchorDate = params.get('a');
  if (params.has('s') && parseISO(params.get('s')) !== null) candidate.sentDate = params.get('s');
  if (params.has('m') && VALID_DELIVERIES.has(params.get('m'))) candidate.deliveryMethod = params.get('m');
  return candidate;
}

// Compute minimum statutory expiry and period-aligned Notice to Quit dates
function computeNoticeResult(cfg) {
  const sentMs = parseISO(cfg.sentDate) ?? parseISO(todayISO());
  const workDays = cfg.deliveryMethod === 'first-class' ? 2 : cfg.deliveryMethod === 'next-day' ? 1 : 0;
  const serviceMs = workDays > 0 ? addWorkingDays(sentMs, workDays) : sentMs;

  let minMonths = 0;
  let minDays = 28;
  let alignToPeriod = true;

  if (cfg.jurisdiction === 'england-rra') {
    minMonths = 2;
    minDays = 0;
  } else if (cfg.jurisdiction === 'england-common') {
    if (cfg.rentCycle === 'monthly') {
      minMonths = 1;
      minDays = 0;
    } else {
      minMonths = 0;
      minDays = 28;
    }
  } else if (cfg.jurisdiction === 'wales-rhwa') {
    minMonths = 0;
    minDays = 28;
  } else if (cfg.jurisdiction === 'scotland-prt') {
    minMonths = 0;
    minDays = 28;
    alignToPeriod = false;
  }

  const minEndMs = minMonths > 0
    ? addMonthsClamped(serviceMs, minMonths)
    : serviceMs + minDays * DAY_MS;
  const minDayCount = Math.round((minEndMs - serviceMs) / DAY_MS);

  if (!alignToPeriod) {
    return {
      sentMs,
      serviceMs,
      workDays,
      minMonths,
      minDayCount,
      endMs: minEndMs,
      altFirstDayMs: null,
      periodStartMs: null,
      periodEndMs: null,
      alignToPeriod: false,
      prefersFirstDay: false
    };
  }

  let periodStartMs;
  let periodEndMs;
  let firstDayCandidateMs;

  if (cfg.rentCycle === 'monthly') {
    const ref = new Date(minEndMs);
    let y = ref.getUTCFullYear();
    let m1 = ref.getUTCMonth() + 1;
    // Scan monthly periods starting near minEndMs
    let foundLast = null;
    let foundFirst = null;
    for (let offset = -1; offset <= 3; offset++) {
      const totalM0 = y * 12 + (m1 - 1) + offset;
      const py = Math.floor(totalM0 / 12);
      const pm1 = (totalM0 % 12) + 1;
      const ny = Math.floor((totalM0 + 1) / 12);
      const nm1 = ((totalM0 + 1) % 12) + 1;
      const pStart = makeClampedUTC(py, pm1, cfg.rentDueDay);
      const nextStart = makeClampedUTC(ny, nm1, cfg.rentDueDay);
      const pEnd = nextStart - DAY_MS;
      if (foundFirst === null && pStart >= minEndMs) {
        foundFirst = { start: pStart, end: pEnd };
      }
      if (foundLast === null && pEnd >= minEndMs) {
        foundLast = { start: pStart, end: pEnd };
      }
    }
    periodStartMs = foundLast.start;
    periodEndMs = foundLast.end;
    firstDayCandidateMs = foundFirst.start;
  } else {
    const cycleDays = cfg.rentCycle === 'weekly' ? 7 : cfg.rentCycle === 'fortnightly' ? 14 : 28;
    const anchorMs = parseISO(cfg.rentAnchorDate) ?? serviceMs;
    const diffDays = Math.floor((minEndMs - anchorMs) / DAY_MS);
    let kEnd = Math.floor(diffDays / cycleDays) - 1;
    while (anchorMs + (kEnd + 1) * cycleDays * DAY_MS - DAY_MS < minEndMs) kEnd++;
    periodStartMs = anchorMs + kEnd * cycleDays * DAY_MS;
    periodEndMs = anchorMs + (kEnd + 1) * cycleDays * DAY_MS - DAY_MS;

    let kFirst = kEnd - 1;
    while (anchorMs + kFirst * cycleDays * DAY_MS < minEndMs) kFirst++;
    firstDayCandidateMs = anchorMs + kFirst * cycleDays * DAY_MS;
  }

  const prefersFirstDay = firstDayCandidateMs < periodEndMs;
  const primaryEndMs = prefersFirstDay ? firstDayCandidateMs : periodEndMs;
  const altMs = prefersFirstDay ? periodEndMs : firstDayCandidateMs;

  return {
    sentMs,
    serviceMs,
    workDays,
    minMonths,
    minDayCount,
    endMs: primaryEndMs,
    altMs,
    periodStartMs,
    periodEndMs,
    alignToPeriod: true,
    prefersFirstDay
  };
}

function findCutoffDate(cfg, targetEndMs) {
  const startMs = parseISO(cfg.sentDate) ?? parseISO(todayISO());
  let lastValid = startMs;
  for (let i = 1; i <= 70; i++) {
    const probeMs = startMs + i * DAY_MS;
    const probeCfg = { ...cfg, sentDate: toISO(probeMs) };
    const res = computeNoticeResult(probeCfg);
    if (res.endMs === targetEndMs) {
      lastValid = probeMs;
    } else if (res.endMs > targetEndMs) {
      break;
    }
  }
  return lastValid;
}

// Populate day 1..31 selector with UK ordinals
function ordinal(n) {
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 13) return `${n}th`;
  const mod10 = n % 10;
  if (mod10 === 1) return `${n}st`;
  if (mod10 === 2) return `${n}nd`;
  if (mod10 === 3) return `${n}rd`;
  return `${n}th`;
}

const dueSelect = el('rentDueDay');
for (let d = 1; d <= 31; d++) {
  dueSelect.add(new Option(ordinal(d), String(d)));
}

let state = applyHashParams(loadState());

function isAppDirty() {
  const def = defaultState();
  return state.jurisdiction !== def.jurisdiction ||
    state.rentCycle !== def.rentCycle ||
    state.rentDueDay !== def.rentDueDay ||
    !Object.values(state.checks).every(Boolean);
}

function syncFormFromState() {
  el('jurisdiction').value = state.jurisdiction;
  el('rentCycle').value = state.rentCycle;
  el('rentDueDay').value = String(state.rentDueDay);
  el('rentAnchorDate').value = state.rentAnchorDate;
  el('sentDate').value = state.sentDate;
  el('deliveryMethod').value = state.deliveryMethod;

  const isMonthly = state.rentCycle === 'monthly';
  el('rentDueDayWrap').hidden = !isMonthly;
  el('rentAnchorWrap').hidden = isMonthly;

  const map = {
    deposit: 'chkDeposit',
    gas: 'chkGas',
    epc: 'chkEpc',
    eicr: 'chkEicr',
    licence: 'chkLicence'
  };
  for (const [key, id] of Object.entries(map)) {
    el(id).setAttribute('aria-checked', state.checks[key] ? 'true' : 'false');
  }
}

function buildDraftLetter(cfg, res) {
  const sentStr = formatUKDate(res.sentMs);
  const endStr = formatUKDate(res.endMs);
  const serviceStr = formatUKDate(res.serviceMs);
  const regimeNote = cfg.jurisdiction === 'scotland-prt'
    ? 'Private Residential Tenancy (28 days statutory notice)'
    : cfg.jurisdiction === 'wales-rhwa'
      ? 'Standard Occupation Contract (4 weeks notice aligned to rent period)'
      : cfg.jurisdiction === 'england-common'
        ? 'Periodic Tenancy (aligned to rent period)'
        : 'Assured Periodic Tenancy (2 months notice under the Renters\' Rights Act 2025)';

  return [
    `Date: ${sentStr}`,
    `To: [Landlord / Letting Agent Name]`,
    `Property: [Full Rental Property Address & Postcode]`,
    ``,
    `Re: Formal Tenant Notice to Quit — ${regimeNote}`,
    ``,
    `Dear [Landlord / Letting Agent Name],`,
    ``,
    `Please accept this letter as formal written notice to terminate my periodic tenancy at the above property.`,
    ``,
    `In accordance with the statutory notice period (deemed served on ${serviceStr}), my tenancy will end on ${endStr} (${formatWeekday(res.endMs)}). I will vacate the property and return all keys on or before this date.`,
    ``,
    `Please confirm receipt of this notice in writing and let me know arrangements for the check-out inspection and return of my tenancy deposit.`,
    ``,
    `Yours sincerely,`,
    ``,
    `[Your Full Name(s)]`,
    `[Contact Phone / Email]`
  ].join('\n');
}

function renderCompliance() {
  const c = state.checks;
  const issues = [];
  if (!c.deposit) {
    issues.push('Deposit unprotected or Prescribed Info missing: bars most Section 8 possession claims (except ASB) and exposes the landlord to a 1x–3x deposit penalty claim.');
  }
  if (!c.gas) {
    issues.push('Gas Safety (CP12) missing: serious statutory breach risking local authority civil penalties and prosecution.');
  }
  if (!c.epc) {
    issues.push('EPC (Band E+) missing: unlawful to let under MEES without a valid exemption; risks council enforcement fines.');
  }
  if (!c.eicr) {
    issues.push('EICR / alarms missing: breach of Electrical Safety Standards & Smoke/CO Alarm Regulations; local councils can issue remedial notices and fines.');
  }
  if (!c.licence) {
    issues.push('Property licence / written terms missing: operating an unlicensed licensable HMO/property can trigger a Rent Repayment Order (up to 12–24 months rent) and possession bars.');
  }

  const badge = el('complianceBadge');
  const box = el('complianceSummary');
  box.replaceChildren();

  if (issues.length === 0) {
    badge.textContent = 'All checked';
    badge.className = 'status-pill status-ok';
    box.className = 'verdict-box';
    const p = document.createElement('p');
    p.textContent = 'All 5 core compliance items are confirmed. No documentary compliance bar is flagged on these prerequisites (a landlord serving Section 8 still needs a valid statutory ground and correct notice period).';
    box.append(p);
  } else {
    badge.textContent = `${issues.length} issue${issues.length > 1 ? 's' : ''} flagged`;
    badge.className = 'status-pill status-warn';
    box.className = 'verdict-box is-warn';
    const p = document.createElement('p');
    p.textContent = `${issues.length} compliance prerequisite${issues.length > 1 ? 's are' : ' is'} unchecked:`;
    const ul = document.createElement('ul');
    for (const msg of issues) {
      const li = document.createElement('li');
      li.textContent = msg;
      ul.append(li);
    }
    box.append(p, ul);
  }
}

function render() {
  const res = computeNoticeResult(state);
  const actualDays = Math.round((res.endMs - res.serviceMs) / DAY_MS);
  const alignDelta = actualDays - res.minDayCount;

  el('endDateOut').textContent = formatUKDate(res.endMs);
  if (!res.alignToPeriod) {
    el('endDateMeta').textContent = `${formatWeekday(res.endMs)} · Any day allowed (Scotland PRT)`;
    el('altDateNote').hidden = true;
    el('periodWindowOut').textContent = 'Not required (Scotland PRT)';
  } else if (res.prefersFirstDay) {
    el('endDateMeta').textContent = `${formatWeekday(res.endMs)} · First day of rent period (Crate v Miller)`;
    el('altDateNote').textContent = `Or ${formatUKDate(res.altMs)} (${formatWeekday(res.altMs)}) as the last day of the following rent period.`;
    el('altDateNote').hidden = false;
    el('periodWindowOut').textContent = `${formatUKDate(res.periodStartMs)} – ${formatUKDate(res.periodEndMs)}`;
  } else {
    el('endDateMeta').textContent = `${formatWeekday(res.endMs)} · Last day of rent period`;
    el('altDateNote').textContent = `Under Crate v Miller [1947], expiring on ${formatUKDate(res.altMs)} (first day of next period) is also valid.`;
    el('altDateNote').hidden = false;
    el('periodWindowOut').textContent = `${formatUKDate(res.periodStartMs)} – ${formatUKDate(res.periodEndMs)}`;
  }

  el('serviceDateOut').textContent = res.workDays > 0
    ? `${formatUKDate(res.serviceMs)} (+${res.workDays} working day${res.workDays > 1 ? 's' : ''})`
    : `${formatUKDate(res.serviceMs)} (same day)`;

  el('minNoticeOut').textContent = res.minMonths > 0
    ? `${res.minMonths} calendar month${res.minMonths > 1 ? 's' : ''} (${res.minDayCount} days)`
    : `${res.minDayCount} days`;

  el('actualNoticeOut').textContent = alignDelta > 0
    ? `${actualDays} days (+${alignDelta}d period align)`
    : `${actualDays} days`;

  const cutoffMs = findCutoffDate(state, res.endMs);
  el('cutoffTip').textContent = cutoffMs > res.sentMs
    ? `Serve on or before ${formatUKDate(cutoffMs)} (${formatWeekday(cutoffMs)}) to keep ${formatUKDate(res.endMs)}.`
    : `Today is the final day to serve for ${formatUKDate(res.endMs)} under these delivery settings.`;

  el('draftLetter').textContent = buildDraftLetter(state, res);
  renderCompliance();
}

function updateAndPersist() {
  saveState(state);
  render();
}

// Wire form inputs
el('jurisdiction').onchange = e => { state.jurisdiction = e.target.value; updateAndPersist(); };
el('rentCycle').onchange = e => {
  state.rentCycle = e.target.value;
  syncFormFromState();
  updateAndPersist();
};
el('rentDueDay').onchange = e => { state.rentDueDay = Number(e.target.value); updateAndPersist(); };
el('rentAnchorDate').onchange = e => {
  if (parseISO(e.target.value) !== null) {
    state.rentAnchorDate = e.target.value;
    updateAndPersist();
  }
};
el('sentDate').onchange = e => {
  if (parseISO(e.target.value) !== null) {
    state.sentDate = e.target.value;
    updateAndPersist();
  }
};
el('deliveryMethod').onchange = e => { state.deliveryMethod = e.target.value; updateAndPersist(); };

// Wire compliance switches
const switchMap = [
  ['chkDeposit', 'deposit'],
  ['chkGas', 'gas'],
  ['chkEpc', 'epc'],
  ['chkEicr', 'eicr'],
  ['chkLicence', 'licence']
];
for (const [id, key] of switchMap) {
  el(id).onclick = () => {
    state.checks[key] = !state.checks[key];
    syncFormFromState();
    updateAndPersist();
  };
}

// Clipboard helper with graceful fallback
async function copyText(text, successMsg) {
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
      return;
    }
  } catch {
    // Fall through to legacy execCommand copy
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.append(ta);
  ta.select();
  try {
    document.execCommand('copy');
    showToast(successMsg);
  } catch {
    showToast('Copy failed — select text manually to copy.', 2500);
  } finally {
    ta.remove();
  }
}

el('copyNoticeBtn').onclick = () => {
  copyText(el('draftLetter').textContent, 'Notice letter copied');
};

el('copyDraftBtn').onclick = () => {
  copyText(el('draftLetter').textContent, 'Draft text copied');
};

el('shareBtn').onclick = async () => {
  const params = new URLSearchParams({
    j: state.jurisdiction,
    c: state.rentCycle,
    d: String(state.rentDueDay),
    a: state.rentAnchorDate,
    s: state.sentDate,
    m: state.deliveryMethod
  });
  const base = location.protocol === 'file:'
    ? 'https://peterkuo.github.io/uk-section21-notice/'
    : `${location.origin}${location.pathname}`;
  const url = `${base}#${params.toString()}`;
  const summary = `UK Notice to Quit — Earliest valid end date: ${el('endDateOut').textContent} (${el('endDateMeta').textContent}).`;
  if (navigator.share) {
    try {
      await navigator.share({ title: 'UK Notice to Quit Generator', text: summary, url });
      return;
    } catch {
      // Fall back to clipboard copy on cancel or unsupported desktop share
    }
  }
  await copyText(`${summary}\n${url}`, 'Share link & summary copied');
};

el('resetBtn').onclick = () => {
  const previous = JSON.parse(JSON.stringify(state));
  state = defaultState();
  if (location.protocol !== 'file:' && location.hash) {
    history.replaceState(null, '', location.pathname + location.search);
  }
  syncFormFromState();
  updateAndPersist();
  showToast('Reset to defaults', 4000, () => {
    state = previous;
    syncFormFromState();
    updateAndPersist();
    showToast('Restored previous settings');
  });
};

// Header version, Help text hydration & modal
el('version').textContent = RELEASE + ' · Beta';
const t = (typeof messages !== 'undefined' && messages.en) || {};
for (const node of document.querySelectorAll('[data-text]')) {
  const key = node.dataset.text;
  if (t[key]) node.textContent = t[key];
}
el('help').onclick = () => dialog.showModal();

const fb = el('feedback');
if (fb) {
  const params = new URLSearchParams({ app: 'uk-section21-notice', v: RELEASE, lang: 'en' });
  fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
}

document.addEventListener('keydown', event => {
  if (event.key === '?' && !event.ctrlKey && !event.metaKey && !event.altKey) {
    const tag = document.activeElement?.tagName;
    if (tag !== 'INPUT' && tag !== 'SELECT' && tag !== 'TEXTAREA' && !dialog.open) {
      event.preventDefault();
      dialog.showModal();
    }
  }
});

syncFormFromState();
render();
