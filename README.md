# Little Trail HK

An AI Hiking Companion That Learns from Every Journey.

Hong Kong AI Agent Challenge — Open Challenge / Student Stream.

## Development status

Selective migration from the Wenye prototype; see BASELINE.md. This is a private development snapshot, not a deployed or fully localised release. AI planning, public evidence retrieval, remote feedback and team services require independent configuration. No old production endpoints should be used. Historic source modules and tests remain for migration review.

## Scope

Plan → Experience → Reflect → Adapt. User-authorised, editable and deletable memory; traceable evidence; conservative safety checks. Traditional Chinese and English are target languages. Current implementation is not yet fully bilingual.

## Local preview

Serve the repository with `python3 -m http.server 8000`. Do not deploy before regression and isolation checks.

## Mobile layout preview (2026-12-28)

This development iteration adds shared header utilities, a consistent five-destination navigation, a per-browser language preference (Simplified Chinese by default, Hong Kong Traditional Chinese display conversion, initial English coverage), and an offline handbook directory. English is not yet comprehensive; original source quotations and saved plan material are not translated. The handbook intentionally contains no safety instructions until reviewed sources and illustrations are ready. First-time offline preparation requires an online visit; Settings reports the verified cache version. The existing user data model and unavailable AI/backend services are unchanged.

Run unit tests with `node --test tests/*.test.mjs`.
