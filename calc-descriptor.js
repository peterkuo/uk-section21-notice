'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "uk-section21-notice",
  "revision": "2.0.0",
  "mode": "production",
  "templates": [
    "A",
    "B",
    "D"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "GB",
    "jurisdiction": "United Kingdom (England)",
    "taxYear": 2026,
    "effectiveFrom": "2026-01-01",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2027-04-01",
    "authority": "HM Government (MHCLG / GOV.UK) — Renters' Rights Act 2025",
    "officialUrl": "https://www.gov.uk/government/publications/guide-to-the-renters-rights-bill",
    "checkedAt": "2026-12-31",
    "timeZone": "Europe/London",
    "sources": [
      "HM Government (GOV.UK) — Guide to the Renters' Rights Act 2025 (Abolition of Section 21 Effective 1 May 2026 & Rolling Periodic Tenancies): https://www.gov.uk/government/publications/guide-to-the-renters-rights-bill",
      "HM Government (GOV.UK) — Possession Grounds Under Section 8 (Ground 1 & Ground 1A: 4 Months' Notice & 12-Month Initial Protected Period): https://www.gov.uk/evicting-tenants/section-21-and-section-8-notices"
    ],
    "exclusions": [
      "Wales (Renting Homes (Wales) Act 2016), Scotland (Private Residential Tenancy), and Northern Ireland follow separate devolved housing legislation.",
      "Does not evaluate court possession claim deadlines, rent-arrears Ground 8 thresholds, or anti-social behaviour discretionary grounds."
    ],
    "assumptions": [
      "England Renters' Rights Act 2025 abolishes Section 21 no-fault evictions and converts assured shorthold tenancies to rolling periodic tenancies effective 2026-05-01.",
      "Section 8 Ground 1 (moving in) and Ground 1A (sale of property) require 4 months' statutory notice and cannot take effect within the first 12 months of tenancy.",
      "Tenant Notice to Quit under England's rolling periodic tenancy regime requires 2 calendar months' written notice and may be served from day 1."
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "ruleSets": [
    {
      "id": "uk-england-rra-2025-2026",
      "from": "2026-01-01",
      "toExclusive": "2027-01-01",
      "paramsRef": "uk2026"
    }
  ],
  "format": {
    "currency": "GBP",
    "moneyDigits": 0,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "noticeType",
      "type": "enum",
      "options": [
        "section_21",
        "section_8_ground_1a",
        "section_8_ground_1",
        "tenant_ntq"
      ],
      "default": "section_21",
      "privacy": "private",
      "required": true
    },
    {
      "id": "noticeServedDate",
      "type": "date",
      "default": "2026-05-01",
      "privacy": "private",
      "required": true
    },
    {
      "id": "tenancyMonthsElapsed",
      "type": "integer",
      "min": "0",
      "max": "600",
      "default": "14",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "depositProtected",
      "type": "enum",
      "options": [
        "true",
        "false"
      ],
      "default": "true",
      "privacy": "private",
      "required": true
    },
    {
      "id": "complianceDocsServed",
      "type": "enum",
      "options": [
        "true",
        "false"
      ],
      "default": "true",
      "privacy": "private",
      "required": true
    }
  ],
  "params": {
    "uk2026": {
      "zero": "0",
      "one": "1",
      "s21NoticeMonths": "2",
      "s8NoticeMonths": "4",
      "tenantNtqMonths": "2",
      "protectedMonths": "12",
      "epochBaseDate": "1900-01-01",
      "abolitionDate": "2026-05-01",
      "validNoticeTypeTable": {
        "section_21": "1",
        "section_8_ground_1a": "1",
        "section_8_ground_1": "1",
        "tenant_ntq": "1"
      },
      "noticeTypeCodeTable": {
        "section_21": "1",
        "section_8_ground_1a": "2",
        "section_8_ground_1": "3",
        "tenant_ntq": "4"
      },
      "validBoolTable": {
        "true": "1",
        "false": "1"
      },
      "boolFlagTable": {
        "true": "1",
        "false": "0"
      }
    }
  },
  "nodes": [
    {
      "id": "typeValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validNoticeTypeTable",
        "$in.noticeType"
      ]
    },
    {
      "id": "guardType",
      "op": "round.clamp",
      "args": [
        "$n.typeValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "noticeType"
    },
    {
      "id": "guardMonths",
      "op": "round.clamp",
      "args": [
        "$in.tenancyMonthsElapsed"
      ],
      "hardMin": "0",
      "hardMax": "600",
      "errorField": "tenancyMonthsElapsed"
    },
    {
      "id": "depValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validBoolTable",
        "$in.depositProtected"
      ]
    },
    {
      "id": "guardDeposit",
      "op": "round.clamp",
      "args": [
        "$n.depValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "depositProtected"
    },
    {
      "id": "compValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validBoolTable",
        "$in.complianceDocsServed"
      ]
    },
    {
      "id": "guardCompliance",
      "op": "round.clamp",
      "args": [
        "$n.compValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "complianceDocsServed"
    },
    {
      "id": "servedSpan",
      "op": "date.days",
      "includeStart": true,
      "includeEnd": true,
      "args": [
        "$p.epochBaseDate",
        "$in.noticeServedDate"
      ],
      "errorField": "noticeServedDate"
    },
    {
      "id": "abolitionSpan",
      "op": "date.days",
      "includeStart": true,
      "includeEnd": true,
      "args": [
        "$p.epochBaseDate",
        "$p.abolitionDate"
      ]
    },
    {
      "id": "postMay2026Periodic",
      "op": "logic.gte",
      "args": [
        "$n.servedSpan.calendarDays",
        "$n.abolitionSpan.calendarDays"
      ]
    },
    {
      "id": "typeCode",
      "op": "lookup.exact",
      "args": [
        "$p.noticeTypeCodeTable",
        "$in.noticeType"
      ],
      "requires": [
        "$n.guardType"
      ]
    },
    {
      "id": "isSection21",
      "op": "logic.eq",
      "args": [
        "$n.typeCode",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "isGround1A",
      "op": "logic.eq",
      "args": [
        "$n.typeCode",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "isGround1",
      "op": "logic.eq",
      "args": [
        "$n.typeCode",
        {
          "int": "3"
        }
      ]
    },
    {
      "id": "isTenantNtq",
      "op": "logic.eq",
      "args": [
        "$n.typeCode",
        {
          "int": "4"
        }
      ]
    },
    {
      "id": "isSection8ProtectedGround",
      "op": "logic.or",
      "args": [
        "$n.isGround1A",
        "$n.isGround1"
      ]
    },
    {
      "id": "depFlag",
      "op": "lookup.exact",
      "args": [
        "$p.boolFlagTable",
        "$in.depositProtected"
      ],
      "requires": [
        "$n.guardDeposit"
      ]
    },
    {
      "id": "hasDepositProtected",
      "op": "logic.eq",
      "args": [
        "$n.depFlag",
        "$p.one"
      ]
    },
    {
      "id": "compFlag",
      "op": "lookup.exact",
      "args": [
        "$p.boolFlagTable",
        "$in.complianceDocsServed"
      ],
      "requires": [
        "$n.guardCompliance"
      ]
    },
    {
      "id": "hasComplianceDocs",
      "op": "logic.eq",
      "args": [
        "$n.compFlag",
        "$p.one"
      ]
    },
    {
      "id": "preS21Compliant",
      "op": "logic.and",
      "args": [
        "$n.hasDepositProtected",
        "$n.hasComplianceDocs"
      ]
    },
    {
      "id": "section21Abolished",
      "op": "logic.and",
      "args": [
        "$n.isSection21",
        "$n.postMay2026Periodic"
      ]
    },
    {
      "id": "notAbolished",
      "op": "logic.not",
      "args": [
        "$n.postMay2026Periodic"
      ]
    },
    {
      "id": "s21Valid",
      "op": "logic.and",
      "args": [
        "$n.notAbolished",
        "$n.preS21Compliant"
      ]
    },
    {
      "id": "meetsProtectedPeriod",
      "op": "logic.gte",
      "args": [
        "$in.tenancyMonthsElapsed",
        "$p.protectedMonths"
      ],
      "requires": [
        "$n.guardMonths"
      ]
    },
    {
      "id": "rawMonthsLeft",
      "op": "math.sub",
      "args": [
        "$p.protectedMonths",
        "$in.tenancyMonthsElapsed"
      ],
      "requires": [
        "$n.guardMonths"
      ]
    },
    {
      "id": "s8MonthsLeft",
      "op": "agg.max",
      "args": [
        "$p.zero",
        "$n.rawMonthsLeft"
      ]
    },
    {
      "id": "zeroVal",
      "op": "math.add",
      "args": [
        "$p.zero",
        "$p.zero"
      ]
    },
    {
      "id": "s21MonthsVal",
      "op": "math.add",
      "args": [
        "$p.s21NoticeMonths",
        "$p.zero"
      ]
    },
    {
      "id": "s8MonthsVal",
      "op": "math.add",
      "args": [
        "$p.s8NoticeMonths",
        "$p.zero"
      ]
    },
    {
      "id": "tenantNtqMonthsVal",
      "op": "math.add",
      "args": [
        "$p.tenantNtqMonths",
        "$p.zero"
      ]
    },
    {
      "id": "protectedPeriodMonthsLeft",
      "op": "logic.if",
      "args": [
        "$n.isSection8ProtectedGround",
        "$n.s8MonthsLeft",
        "$n.zeroVal"
      ]
    },
    {
      "id": "validIfNotS21",
      "op": "logic.if",
      "args": [
        "$n.isTenantNtq",
        {
          "literal": true
        },
        "$n.meetsProtectedPeriod"
      ]
    },
    {
      "id": "valid",
      "op": "logic.if",
      "args": [
        "$n.isSection21",
        "$n.s21Valid",
        "$n.validIfNotS21"
      ]
    },
    {
      "id": "s21ReqMonths",
      "op": "logic.if",
      "args": [
        "$n.postMay2026Periodic",
        "$n.zeroVal",
        "$n.s21MonthsVal"
      ]
    },
    {
      "id": "nonS21ReqMonths",
      "op": "logic.if",
      "args": [
        "$n.isTenantNtq",
        "$n.tenantNtqMonthsVal",
        "$n.s8MonthsVal"
      ]
    },
    {
      "id": "requiredNoticeMonths",
      "op": "logic.if",
      "args": [
        "$n.isSection21",
        "$n.s21ReqMonths",
        "$n.nonS21ReqMonths"
      ]
    },
    {
      "id": "s21PreCompStatus",
      "op": "logic.if",
      "args": [
        "$n.hasComplianceDocs",
        {
          "literal": "valid_pre_abolition_s21"
        },
        {
          "literal": "invalid_compliance_docs"
        }
      ]
    },
    {
      "id": "s21PreStatus",
      "op": "logic.if",
      "args": [
        "$n.hasDepositProtected",
        "$n.s21PreCompStatus",
        {
          "literal": "invalid_deposit_unprotected"
        }
      ]
    },
    {
      "id": "s21Status",
      "op": "logic.if",
      "args": [
        "$n.postMay2026Periodic",
        {
          "literal": "abolished_2026_05_01"
        },
        "$n.s21PreStatus"
      ]
    },
    {
      "id": "s8Status",
      "op": "logic.if",
      "args": [
        "$n.meetsProtectedPeriod",
        {
          "literal": "valid_section_8_4m"
        },
        {
          "literal": "blocked_protected_period"
        }
      ]
    },
    {
      "id": "nonS21Status",
      "op": "logic.if",
      "args": [
        "$n.isTenantNtq",
        {
          "literal": "valid_tenant_ntq_2m"
        },
        "$n.s8Status"
      ]
    },
    {
      "id": "statusCode",
      "op": "logic.if",
      "args": [
        "$n.isSection21",
        "$n.s21Status",
        "$n.nonS21Status"
      ]
    }
  ],
  "outputs": [
    {
      "id": "valid",
      "ref": "$n.valid",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "requiredNoticeMonths",
      "ref": "$n.requiredNoticeMonths",
      "type": "integer",
      "primary": true
    },
    {
      "id": "protectedPeriodMonthsLeft",
      "ref": "$n.protectedPeriodMonthsLeft",
      "type": "integer",
      "primary": false
    },
    {
      "id": "postMay2026Periodic",
      "ref": "$n.postMay2026Periodic",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "section21Abolished",
      "ref": "$n.section21Abolished",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "statusCode",
      "ref": "$n.statusCode",
      "type": "text",
      "primary": false
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "advanced"
      },
      {
        "type": "kpi"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ]
  },
  "oracles": {
    "file": "tools/oracles/index.json"
  },
  "acceptance": {
    "desktopMaxWidth": 1280,
    "mobileMinWidth": 360,
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ]
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
