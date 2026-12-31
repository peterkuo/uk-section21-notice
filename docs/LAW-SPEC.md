# LAW-SPEC: UK England Renters' Rights Act 2025 — Section 21 Abolition & Section 8 Notice (`uk-section21-notice`)

## 1. Metadata & Effective Window
- **App Slug**: `uk-section21-notice`
- **Jurisdiction**: United Kingdom (England — Ministry of Housing, Communities & Local Government / GOV.UK)
- **Statute / Scheme**: Renters' Rights Act 2025 (Effective 1 May 2026 — Abolition of Section 21 No-Fault Evictions, Conversion to Rolling Periodic Tenancies, & Section 8 Grounds incl. 4-Month Notice / 12-Month Protected Period for Ground 1A Sale)
- **Active Law Window**: `2026-05-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-04-01`
- **Currency & Rounding**: Exact statutory calendar dates, months, and boolean validity checks.
- **R0 Status**: `DRAFT`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | HM Government (GOV.UK) | Guide to the Renters' Rights Act 2025 — Abolition of Section 21 Effective 1 May 2026 & Rolling Periodic Tenancies | https://www.gov.uk/government/publications/guide-to-the-renters-rights-bill |
| S2 | HM Government (GOV.UK) | Possession Grounds Under Section 8 (Ground 1 & Ground 1A: 4 Months' Notice & 12-Month Initial Protected Period) | https://www.gov.uk/evicting-tenants/section-21-and-section-8-notices |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `noticeType` | enum | `section_21` \| `section_8_ground_1a` | `section_21` | Section 21 no-fault notices are statutorily abolished in England from `2026-05-01`. |
| `noticeServedDate` | date | `YYYY-MM-DD` | `2026-05-01` | Date landlord serves possession notice (`>= 2026-05-01` invalidates Section 21). |
| `tenancyMonthsElapsed` | integer | `>= 0` | `14` | Months elapsed since tenancy start (`< 12` blocks Ground 1 / 1A termination). |
| `depositProtected` | boolean | `true` \| `false` | `true` | Unprotected deposit invalidates pre-May-2026 Section 21 notices. |

### 3.2 Core Statutory Rules (Effective 1 May 2026, S1, S2)
1. **Section 21 Abolition**: Any Section 21 notice served on or after **`2026-05-01`** is **invalid** (`valid = false`).
2. **Section 8 Ground 1A (Sale) / Ground 1 (Moving In)**: Requires **`4 months`** notice and **cannot** take effect within the first **`12 months`** of tenancy.
3. **Tenancy Structure**: All private assured shorthold tenancies convert automatically to rolling periodic tenancies on `2026-05-01`.

### 3.3 Exact Calculation Algorithm
```text
if noticeType == 'section_21':
  if noticeServedDate >= '2026-05-01': valid = false; reason = 'abolished_2026_05_01'
  else: valid = depositProtected; requiredNoticeMonths = 2
else: # section_8_ground_1a
  valid = (tenancyMonthsElapsed >= 12)
  requiredNoticeMonths = 4
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Section 21 served 2026-05-01 -> invalid, abolished under Renters' Rights Act)**: `noticeType=section_21, noticeServedDate=2026-05-01, valid=false` (S1).
2. **Case 2 (Section 8 Ground 1A sale, month 14 >= 12 -> valid, 4 months notice)**: `noticeType=section_8_ground_1a, tenancyMonthsElapsed=14, valid=true, requiredNoticeMonths=4` (S2).
3. **Case 3 (Section 8 Ground 1A sale, month 8 < 12 -> blocked during 12-month protected period)**: `noticeType=section_8_ground_1a, tenancyMonthsElapsed=8, valid=false` (S2).
4. **Case 4 (Pre-abolition Section 21 served 2026-03-01 with unprotected deposit -> invalid)**: `noticeType=section_21, noticeServedDate=2026-03-01, depositProtected=false, valid=false` (S2).
5. **Case 5 (Post-2026-05-01 tenancy type -> rolling periodic tenancy)**: `postMay2026Periodic=true` (S1).

## 5. Uncertainties & Open Questions
- Runtime audit (`MISMATCH`, `HIGH`): `app.js` (lines 176-282, 353-391) implements a Tenant Notice to Quit period calculator (`england-rra minMonths=2`) plus a static checklist, lacking `noticeType` (`section_21` vs `section_8_ground_1a`), 2026-05-01 Section 21 abolition date validation, and Section 8 Ground 1A 4-month notice / 12-month protected-period logic (Cases 1-4 unsupported).

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified England Renters' Rights Act 2025 (Section 21 abolished 1 May 2026, Section 8 Ground 1A 4-month notice & 12-month protected period) across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | codex-law-backfill | `implementation-bug` | R0 runtime audit found MISMATCH (HIGH): app.js implements Tenant Notice to Quit rather than 2026-05-01 Section 21 abolition validation and Section 8 Ground 1A 4-month/12-month rules (Cases 1-4 unsupported). | S1, S2 |
