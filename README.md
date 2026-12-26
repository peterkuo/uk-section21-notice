# UK Notice to Quit Generator (`uk-section21-notice`)

**Live site:** <https://peterkuo.github.io/uk-section21-notice/> · **Directory:** <https://peterkuo.github.io/webApps/>

A minimalist, 100% local offline calculator for UK periodic tenancy **Notice to Quit** end dates aligned to rent periods, paired with an England/UK **Landlord Compliance Check** (Deposit Protection, Gas Safety CP12, EPC, EICR & Licensing).

> **Region-locked (`GB`):** Designed specifically for United Kingdom tenancy rules (England, Wales, and Scotland) in en-GB English.
> **Disclaimer:** For local calculation and reference only — not formal legal advice. Always check your written tenancy agreement and consult Shelter, Citizens Advice, or a qualified housing solicitor before serving or relying on any notice.

## Features

- **Rent-period aligned Notice to Quit dates**:
  - **England — Assured Periodic (Renters' Rights Act 2025, commenced 1 May 2026)**: 2 calendar months' minimum notice (*Dodds v Walker* [1981] corresponding-date rule), aligned to the last day of a rent period (or first day of next period under *Crate v Miller* [1947]).
  - **England — Common Law / Excluded**: 1 calendar month (monthly) or 4 weeks / 28 days (weekly, fortnightly, 4-weekly), aligned to rent periods.
  - **Wales — Standard Occupation Contract**: 4 weeks' minimum notice aligned to rent periods.
  - **Scotland — Private Residential Tenancy (PRT)**: 28 days' minimum notice (any end day permitted).
- **Deemed service timing**: Supports same-day delivery, +1 working day, and 1st class post (+2 working days), plus serve-by cutoff calculation to avoid slipping into an extra rent month.
- **Landlord Compliance Check**: Interactive check covering Tenancy Deposit Protection (30-day rule & Prescribed Information), Gas Safety (CP12), EPC (Band E+), EICR & smoke/CO alarms, and Property Licensing, reflecting post-1 May 2026 Section 21 abolition and Section 8 / deposit-penalty consequences.
- **Written Notice Draft & Shareable Rule Link**: Copies a formatted Notice to Quit draft letter or a zero-PII parameter link locally.

## Page views

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/uk-section21-notice/`. The request uses a fixed title and a random cache buster. It excludes URL parameters, fragments, user input and actions. Local previews, offline launches and downloaded files skip counting.

## Updates and offline use

Browser tabs check for a new release each time you open or reload the page. An installed app keeps a separate copy. Use **? → Check for updates and install** in the installed app to upgrade it. Both modes work offline using their last complete copy.

With the page focused, press `Ctrl+S`, `⌘S`, or click **? → Download offline HTML** to save a standalone single-file HTML copy (`offline.html`).

For iPhone and iPad, use Safari’s Share menu → **Add to Home Screen**. For Android, use Chrome’s ⋮ menu → **Install** or **Add to Home screen**.

## Development

Use Node.js 22.15+ or 24+ and Git. Run from the project root:

```sh
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## Author and licence

Written by **TaiOne** (which sounds like Taiwan).

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
