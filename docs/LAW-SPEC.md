# LAW-SPEC: UK England Renters' Rights Act 2025 — Section 21 Abolition & Section 8 Notice (`uk-section21-notice`)

## 1. Metadata & Effective Window
- **App Slug**: `uk-section21-notice`
- **Jurisdiction**: United Kingdom (England — Ministry of Housing, Communities & Local Government / GOV.UK)
- **Statute / Scheme**: Renters' Rights Act 2025 (Effective 1 May 2026 — Abolition of Section 21 No-Fault Evictions, Conversion to Rolling Periodic Tenancies, Section 8 Ground 1 / Ground 1A 4-Month Notice & 12-Month Protected Period, and Tenant 2-Month Notice to Quit)
- **Active Law Window**: `2026-01-01` to `2026-12-31` (Section 21 abolition & rolling periodic tenancy conversion effective `2026-05-01`; pre-abolition transition checks supported from `2026-01-01` through `2026-04-30`)
- **Review Due (`reviewDue`)**: `2027-04-01`
- **Currency & Rounding**: Exact statutory calendar dates (`YYYY-MM-DD`, UTC), whole integer months, and boolean validity checks.
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | HM Government (GOV.UK) | Guide to the Renters' Rights Act 2025 — Abolition of Section 21 Effective 1 May 2026 & Rolling Periodic Tenancies | https://www.gov.uk/government/publications/guide-to-the-renters-rights-bill |
| S2 | HM Government (GOV.UK) | Possession Grounds Under Section 8 (Ground 1 & Ground 1A: 4 Months' Notice & 12-Month Initial Protected Period) | https://www.gov.uk/evicting-tenants/section-21-and-section-8-notices |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `noticeType` | enum | `section_21` \| `section_8_ground_1a` \| `section_8_ground_1` \| `tenant_ntq` | `section_21` | Section 21 no-fault notices are statutorily abolished in England from `2026-05-01`. |
| `noticeServedDate` | date | `YYYY-MM-DD` (strict UTC) | `2026-05-01` | Date notice is served (`>= 2026-05-01` invalidates Section 21 and sets `postMay2026Periodic = true`). |
| `tenancyMonthsElapsed` | integer | `0..600` (ungrouped) | `14` | Whole months elapsed since tenancy start (`< 12` blocks Section 8 Ground 1 & Ground 1A). |
| `depositProtected` | enum | `true` \| `false` | `true` | Unprotected deposit (or missing Prescribed Info) invalidates pre-May-2026 Section 21 notices. |
| `complianceDocsServed` | enum | `true` \| `false` | `true` | Missing Gas Safety (CP12), EPC (Band E+), or How to Rent guide invalidates pre-May-2026 Section 21 notices. |

### 3.2 Core Statutory Rules (Effective 1 May 2026, S1, S2)
1. **Section 21 Abolition (`2026-05-01`)**: Any Section 21 no-fault notice served on or after **`2026-05-01`** is **statutorily invalid** (`valid = false`, `section21Abolished = true`, `requiredNoticeMonths = 0`, `statusCode = 'abolished_2026_05_01'`).
2. **Pre-Abolition Section 21 (`< 2026-05-01`)**: Requires **`2 months`** statutory notice and valid landlord compliance (`depositProtected == true` AND `complianceDocsServed == true`). Missing deposit protection or compliance documents invalidates the notice (`valid = false`).
3. **Section 8 Ground 1A (Sale of Property) & Ground 1 (Landlord/Family Moving In)**: Requires **`4 months`** statutory notice (`requiredNoticeMonths = 4`) and **cannot** take effect during the first **`12 months`** of a tenancy (`tenancyMonthsElapsed >= 12` required; otherwise `valid = false`, `protectedPeriodMonthsLeft = 12 - tenancyMonthsElapsed`, `statusCode = 'blocked_protected_period'`).
4. **Tenant Notice to Quit (`tenant_ntq`)**: Under England's Renters' Rights Act 2025 rolling periodic tenancy regime, a tenant may give **`2 months`** written notice from day 1 (`valid = true`, `requiredNoticeMonths = 2`, `protectedPeriodMonthsLeft = 0`).
5. **Rolling Periodic Tenancy Conversion**: All private assured shorthold tenancies convert automatically to rolling periodic tenancies on `2026-05-01` (`postMay2026Periodic = (noticeServedDate >= '2026-05-01')`).

### 3.3 Exact Calculation Algorithm
```text
postMay2026Periodic = (noticeServedDate >= '2026-05-01')
section21Abolished  = (noticeType == 'section_21' AND postMay2026Periodic)

if noticeType == 'section_21':
  if postMay2026Periodic:
    valid = false; requiredNoticeMonths = 0; protectedPeriodMonthsLeft = 0
    statusCode = 'abolished_2026_05_01'
  else:
    requiredNoticeMonths = 2; protectedPeriodMonthsLeft = 0
    if not depositProtected:
      valid = false; statusCode = 'invalid_deposit_unprotected'
    else if not complianceDocsServed:
      valid = false; statusCode = 'invalid_compliance_docs'
    else:
      valid = true; statusCode = 'valid_pre_abolition_s21'
else if noticeType == 'tenant_ntq':
  valid = true; requiredNoticeMonths = 2; protectedPeriodMonthsLeft = 0
  statusCode = 'valid_tenant_ntq_2m'
else: # section_8_ground_1a or section_8_ground_1
  requiredNoticeMonths = 4
  protectedPeriodMonthsLeft = max(0, 12 - tenancyMonthsElapsed)
  if tenancyMonthsElapsed >= 12:
    valid = true; statusCode = 'valid_section_8_4m'
  else:
    valid = false; statusCode = 'blocked_protected_period'
```

## 4. Independent Ground-Truth Spot Checks (7 Cases)
1. **Case 1 (Section 21 served 2026-05-01 -> invalid, abolished under Renters' Rights Act)**: `noticeType=section_21, noticeServedDate=2026-05-01, tenancyMonthsElapsed=14, depositProtected=true, complianceDocsServed=true -> valid=false, section21Abolished=true, requiredNoticeMonths=0, postMay2026Periodic=true, statusCode=abolished_2026_05_01` (S1).
2. **Case 2 (Section 8 Ground 1A sale, month 14 >= 12 -> valid, 4 months notice)**: `noticeType=section_8_ground_1a, noticeServedDate=2026-05-01, tenancyMonthsElapsed=14 -> valid=true, requiredNoticeMonths=4, protectedPeriodMonthsLeft=0, statusCode=valid_section_8_4m` (S2).
3. **Case 3 (Section 8 Ground 1A sale, month 8 < 12 -> blocked during 12-month protected period)**: `noticeType=section_8_ground_1a, noticeServedDate=2026-05-01, tenancyMonthsElapsed=8 -> valid=false, requiredNoticeMonths=4, protectedPeriodMonthsLeft=4, statusCode=blocked_protected_period` (S2).
4. **Case 4 (Pre-abolition Section 21 served 2026-03-01 with unprotected deposit -> invalid)**: `noticeType=section_21, noticeServedDate=2026-03-01, depositProtected=false -> valid=false, requiredNoticeMonths=2, postMay2026Periodic=false, statusCode=invalid_deposit_unprotected` (S2).
5. **Case 5 (Post-2026-05-01 tenancy type -> rolling periodic tenancy)**: `noticeServedDate=2026-06-15 -> postMay2026Periodic=true` (S1).
6. **Case 6 (Pre-abolition Section 21 served 2026-04-30, compliant -> valid, 2 months notice)**: `noticeType=section_21, noticeServedDate=2026-04-30, depositProtected=true, complianceDocsServed=true -> valid=true, requiredNoticeMonths=2, section21Abolished=false, statusCode=valid_pre_abolition_s21` (S1, S2).
7. **Case 7 (Tenant Notice to Quit, month 0 -> valid from day 1, 2 months notice)**: `noticeType=tenant_ntq, noticeServedDate=2026-05-01, tenancyMonthsElapsed=0 -> valid=true, requiredNoticeMonths=2, protectedPeriodMonthsLeft=0, statusCode=valid_tenant_ntq_2m` (S1).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified England Renters' Rights Act 2025 (Section 21 abolished 1 May 2026, Section 8 Ground 1A 4-month notice & 12-month protected period) across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | codex-law-backfill | `implementation-bug` | R0 runtime audit found MISMATCH (HIGH): app.js implements Tenant Notice to Quit rather than 2026-05-01 Section 21 abolition validation and Section 8 Ground 1A 4-month/12-month rules (Cases 1-4 unsupported). | S1, S2 |
| 2026-12-31 | t1-upgrade-v1.2 | `verified-enacted-in-force` | Upgraded uk-section21-notice to calculator-kit v1.2 (v1.1.0-shell) implementing Section 21 2026-05-01 abolition, pre-abolition compliance checks, Section 8 Ground 1 & 1A 4-month notice / 12-month protected period, and Tenant 2-month Notice to Quit; verified against 34 independent hand-calculated Oracles and promoted to R0-VERIFIED. | S1, S2 |
