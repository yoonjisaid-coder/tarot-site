# Product & Growth Roadmap

Updated: 2026-09-26

This document extends the existing Untold / tarot-site plan. It does not replace the current love-tarot MVP, its interaction model, or its existing scope.

## Product principle

Build one compounding funnel inside the existing product:

**searchable free content → useful free tool/reading → deeper result → paid report → return visit**

Free results must stand on their own. Paid products sell additional depth, synthesis, history/context, and decision-support framing rather than withholding the basic answer.

Interpretations are reflective/symbolic content, not factual verification of another person's private feelings, guaranteed predictions, medical/legal/financial advice, or certain future outcomes. Do not use fear, fabricated scarcity, fake testimonials/activity counts, or guaranteed outcomes.

## Already reflected in the current project

- Existing love/relationship focus: feelings, contact, ex, reconciliation, relationship future, yes/no, three-card and daily readings.
- Interactive shuffle → pick → reveal flow with the full 78-card deck.
- 78 individual card-meaning pages as an SEO foundation.
- Fortune Cookie as a repeatable free experience.
- Korean/English content support and mobile-first interaction.
- Problem/question-first reading entry points inspired by problem-specific competitor landing pages.
- No forced login/payment in the free MVP.
- Deterministic interpretation structure; no live AI dependency required for the core free experience.
- Clear guardrails against fabricated activity/testimonials/scarcity and guaranteed outcomes.
- Existing engine/data/components remain the base. Do not create a separate project for the growth work below.

## Add to the roadmap

### 1. Searchable content layer

Accumulate evergreen, indexable pages on the first-party domain instead of treating social posts as disposable content.

Initial clusters:
- Tarot: 78 card meanings, upright/reversed meanings, love/relationship intent, combinations and spreads where content is genuinely distinct.
- Love/relationships: their feelings, contact, reconciliation, crush, relationship future and related question-led explainers.
- Later eastern-fortune expansion: saju basics, ilju/day-pillar content, career, money/wealth and relationship topics only when the corresponding calculation/content engine is ready.

Rules:
- One search intent per useful page; no thin programmatic doorway pages.
- Social content with durable search value becomes or links to a canonical site article/tool.
- Internal links connect article → relevant free reading/tool → deeper report where appropriate.
- Search demand and user complaints may be researched across Google, YouTube, Reddit and other useful sources when needed. Do this ad hoc; do not build a separate Agent-Reach infrastructure.

### 2. Free → deeper → paid information architecture

Free reading:
- Complete basic interpretation.
- Card-specific context and practical reflection prompts.
- Relevant card details and related free content.
- Shareable result where appropriate.

Deeper result / preview:
- Additional cross-card synthesis.
- Question-specific patterns and tensions.
- Clear preview of what the paid report adds.
- Never blur or intentionally cripple the free answer.

Paid report (future release, after payment/brand decisions):
- Longer personalized synthesis.
- Multiple sections and cross-reading context.
- Optional history/past-pattern reflection when the relevant input/model exists.
- Topic-specific report, not a renamed generic spread.
- Clearly state the additional information before purchase.

Return loop:
- Daily/periodic reading or fortune cookie.
- Saved result only when storage/account design provides real user value.
- New question or changed situation.
- Future topic/period update.
- Email only if it delivers an explicit benefit such as saved results, requested updates, or genuinely useful new content. No email gate merely to inflate a list.

### 3. Intent-specific landing pages

Preserve love/relationship as the current product priority. Build/validate relationship landing pages first.

Candidate relationship intents:
- Their feelings
- Will they contact me?
- Reconciliation / ex
- Crush
- Relationship future

Career and money/wealth landing pages are later expansions. They require genuinely topic-specific interpretation/content and should reuse the engine rather than create separate products/projects.

Saju/ilju pages belong to the same overall business funnel when eastern-fortune functionality is introduced; do not bolt unimplemented saju claims onto the current tarot engine.

### 4. Monetization by page intent

- Informational SEO pages: user value and internal navigation first; ads may be added where they do not disrupt reading.
- Free tools/readings: complete free utility first; ads can support free use without obstructive placement.
- High-intent question pages: free reading → transparent deeper preview → paid report when implemented.
- Digital products: only when they provide a distinct reusable asset or depth not already present for free.
- Do not place monetization elements mechanically on every page.

### 5. Analytics and iteration

After public launch/analytics setup, evaluate:
- Search impressions/clicks by intent.
- Entry page → free reading start.
- Reading completion.
- Result → related content / deeper preview.
- Repeat visit.
- Paid conversion once payment exists.

Use observed search queries and behavior to decide the next content/landing-page batch. Do not expand merely to maximize URL count.

## Default development gate

Every meaningful release follows this order:

1. Planning — user problem, search intent, business role, existing-component reuse.
2. Current official documentation verification — framework/platform/API requirements before implementation.
3. Implementation — smallest useful change inside the existing repository.
4. Design QC — visual hierarchy, non-generic/brand-consistent design, real references when useful.
5. PC/mobile Browser QC — actual navigation, shuffle, pick, reveal, modal, share/copy and responsive behavior.
6. SEO/accessibility/performance QC — metadata/indexability/internal links, keyboard/semantics, loading and asset weight.
7. Security QC when needed — especially payment, accounts, personal data, external APIs or server-side writes.
8. Source of truth — commit verified decisions/code/docs to this repository.

A release is not considered complete merely because it builds successfully.

## Deferred / unnecessary infrastructure

Do not add at this stage:
- Ruflo.
- A separate Second Brain.
- Token-saving proxy infrastructure.
- A standalone Agent-Reach system.
- New orchestration tools without a concrete revenue/product requirement.
- Separate repositories/products for career, money, saju or content marketing when the existing engine/site can absorb them.

Add tooling only when an identified bottleneck justifies its maintenance cost.

## Release sequence

### R0 — Current MVP stabilization
Keep the existing Untold love-tarot MVP. Finish real PC/mobile browser/device QA, interpretation/design polish, brand/domain decision and public-launch readiness.

### R1 — Search foundation
Strengthen the 78-card SEO pages and relationship-intent content; metadata, indexability, internal linking, sitemap/structured-data decisions, accessibility and performance QC. Connect durable social topics back into these pages.

### R2 — Free acquisition funnel
Improve question-led landing → reading start → complete free result → related content/deeper-preview flow. Add analytics only when public deployment is ready and consent/privacy requirements are handled.

### R3 — Paid-report validation
Define one paid relationship report first. Specify free-vs-paid information boundaries, sample output, report generation logic, price hypothesis and refund/support wording before implementing checkout. Validate report quality before multiplying SKUs.

### R4 — Return loop
Add useful revisit mechanisms (daily/periodic content, saved results or requested updates). Add email only if one of these experiences clearly benefits from it.

### R5 — Adjacent intent expansion
Reuse proven components for career and money/wealth. Research actual search intent/user complaints before building. Each vertical needs its own interpretation/content layer.

### R6 — Eastern-fortune expansion
Add saju/ilju searchable content and tools only with a validated calculation/content model. Connect them into the same free → deeper → paid → return funnel. Cross-system synthesis is a later premium capability, not a launch dependency.

## Competitor lessons absorbed, not copied

From problem-specific fortune/tarot products: use concrete user-problem entry points, free searchable education, and a visible step from free value to deeper paid value.

Do not copy competitor claims, copy, artwork, prices, or unverified accuracy claims. “Past verification” may be explored later as a reflective interaction only if supported by the actual system; never present generated statements as proof of predictive accuracy.


## Project-change precedence (mandatory)

Before applying any new shared operating method, competitor lesson, growth tactic or implementation pattern:
1. Read the latest project Source of Truth and current implementation.
2. Separate confirmed/current decisions from deferred and discarded ideas.
3. Check the proposed change for conflicts.
4. Preserve confirmed project decisions when a conflict exists; do not silently redesign or overwrite them.
5. Absorb shared operating methods only where they strengthen the existing direction.
6. Record only verified changes back into the Source of Truth.

The current Untold love/relationship MVP remains the active product scope. Adjacent fortune verticals remain staged expansions unless explicitly promoted by a later confirmed decision.

## Reading voice: direct, concrete, plain-language

Untold should not sound mystical merely for atmosphere. Interpretation copy must answer the user's question quickly and plainly.

Use this result order:
- **Answer first:** what the cards point to.
- **Timing/status next:** fast/slow, near-term/later, and a bounded time window when the reading is specifically about timing.
- **Why:** the concrete card symbols/patterns behind that reading.
- **Variable:** what could accelerate, delay or change the situation.
- **Action/reflection:** one practical next point when useful.

Avoid vague filler such as “에너지가 열려 있어요”, “우주의 흐름을 믿어보세요”, “가능성이 느껴져요” when a clearer sentence can be written. Prefer language such as “연락 가능성은 낮지 않습니다. 다만 바로 움직이는 카드보다 지연을 뜻하는 카드가 강해서, 이번 주보다 2~6주 안쪽으로 읽는 편이 자연스럽습니다.”

Do not convert symbolic readings into factual certainty. Use clear uncertainty markers only where needed: “카드상”, “이 리딩에서는”, “~로 읽힙니다/보입니다”. Do not bury every sentence in disclaimers.

## Timing readings (add within the existing love-tarot product)

Timing is a first-class relationship question, not a separate product/project.

Initial timing intents:
- 연락은 언제 올까?
- 재회 흐름이 움직이는 시기는 언제일까?
- 새로운 연애는 언제 시작될까?
- 관계가 진전되는 시기는 언제일까?

Timing output must use ranges rather than exact guaranteed dates. The engine may combine card number, suit/element, Major Arcana, orientation and the question context into a deterministic timing band. Define and test the correspondence table before publishing timing claims.

Free timing reading should itself be useful. A simple reading can return:
1. speed: 빠름 / 보통 / 지연,
2. strongest window: e.g. 며칠, 1–3주, 2–6주, 1–3개월, 3개월 이후,
3. reason from the selected card,
4. delay/acceleration variable.

A deeper multi-card reading may add: current pace → delay/acceleration factor → strongest timing window. Paid depth may later combine timing with the wider relationship flow, but the basic timing answer must not be paywalled into uselessness.

Timing copy must never say that a contact, reunion or relationship **will** occur on a guaranteed date. If the spread does not support the event itself, do not manufacture a date; state that timing is not meaningfully readable until the event possibility is established in that reading.

## Full-deck selection UX (R0 confirmed direction)

Latest confirmed product direction: preserve the semicircular full-deck presentation as the tarot selection identity. Do not replace it with a flat “hwatu-board” style grid merely for implementation convenience.

Requirements:
- The user must still understand that the full 78-card deck is available.
- Desktop and mobile must both make the semicircular deck practically explorable and selectable, with clear selection order and feedback.
- Mobile may use responsive scaling, controlled horizontal/rotational exploration or other interaction needed to keep cards tappable, but must not make most of the deck effectively undiscoverable.
- Preserve shuffle, unique selection, selection order, keyboard/reduced-motion behavior where applicable.
- Test actual narrow mobile devices and desktop browsers before R0 is declared complete.
- The 12-card Clarity and 30-card Message decks should remain visually coherent with the same product language where practical.

The confirmed product interaction is manual card choice from the full deck, and the confirmed visual direction is semicircular rather than a flat grid.

## 00.CONTROL TOWER 연동 운영 원칙

추가: 2026-09-26

- 이 프로젝트는 향후 `00.CONTROL TOWER — 중앙관제실`의 관리 대상이 된다.
- 기존에 이 프로젝트에서 확정한 방향·Source of Truth·보류/폐기 결정은 그대로 유지하며 중앙관제실이 이를 임의로 덮어쓰지 않는다. 작업 전 최신 프로젝트 문서와 진행 상태를 확인한다.
- 중앙관제실은 이 프로젝트의 상태, 마감, KPI, 병목, 다음 작업, AI 작업, 사용자 직접 작업, 승인대기, 실험 결과를 관리한다.
- 가능한 반복업무는 AI가 `분석 → 작업 → QC → 승인 요청`까지 처리하고, 사용자는 외부 실행·중요 변경·창작 판단 등 필요한 부분만 최종 승인한다. 승인 요청에는 검토 가능한 결과물, QC 결과, 실행 범위를 포함한다.
- 모든 자동화는 `Research → Plan → Produce → QC → Human Approval → Execute → Measure → Learn`의 closed loop를 지향한다. 측정과 학습 결과는 다음 작업에 반영한다.
- 성공 기준은 자동화의 수가 아니라 **사용자의 직접 노동 감소 + 실제 프로젝트 KPI 개선**이다. 이 원칙 추가만으로 자동화가 연결되거나 실행된 것으로 기록하지 않는다.
- 현 단계의 연애·관계 타로 MVP와 R0–R6 순서, 유료 리포트·인접 분야·추가 인프라의 보류 결정은 유지한다. 공개 전에는 QC 완료율과 사용자 작업시간을, 공개 및 측정 설정 후에는 위 Analytics and iteration의 실제 유입·리딩 완료·재방문 지표를 활용한다. 측정되지 않은 수치는 미측정으로 기록한다.


### 타로/운세 콘텐츠·SEO·QC 연동

- 기존 타로/운세 사이트의 UX·콘텐츠·수익화 방향을 유지하면서 반복적인 콘텐츠/SEO/QC 업무를 중앙관제실에 연결한다. 이 문서의 기존 확정사항과 보류 결정이 우선한다.
- 분석 흐름은 `Search demand → Problem/intent → free entry content → reading/product UX → SEO → conversion → performance → improvement`로 한다. 실행 시에는 위 Human Approval 및 QC 절차를 함께 적용한다.
- “타로 3장” 같은 기능 자체보다 사용자가 알고 싶은 문제와 답을 중심으로 설계한다. 카드 수·스프레드는 질문을 풀기 위한 수단으로 설명하며, 기존 수동 카드 선택과 덱 구성은 유지한다.
- 모호한 번역체 문구를 피하고, 질문에 대한 답과 카드 근거를 쉬운 일상 언어로 연결한다.
- 독자에게 고유한 답이나 실질적인 도움이 없는 thin SEO page를 만들지 않는다. 검색어만 바꾼 유사 페이지의 대량 생성보다 검색의도별 유용성과 기존 페이지 개선을 우선한다.
- 허위 후기·인기·희소성 표현을 사용하지 않는다. 금융·건강 결과를 결정론적으로 예측하거나 전문적 판단을 대신하는 문구를 사용하지 않는다.
- 중앙관제실 보고에는 검색 수요와 근거, 사용자 문제/의도, 진입 콘텐츠, 리딩 UX의 이탈·불편, SEO/QC 문제, 전환 및 성과, 다음 개선안을 연결한다. 관측값과 가설을 구분하고 미측정 지표는 수치를 만들지 않는다.
- 현재 무료 MVP의 전환은 리딩 시작·완료·관련 콘텐츠 이동 등 실제 구현된 행동으로 정의한다. 유료 전환은 결제가 구현된 뒤 측정하며, 이 연동 원칙을 유료화나 인접 운세 분야의 조기 도입 근거로 사용하지 않는다.


## Multilingual edition (verified on a local production build, 2026-10-25)

Recorded facts only. Not yet pushed or deployed; production still serves the R0 branch until the owner deploys.

- **Languages:** English, Korean, Japanese, Spanish (neutral international, tú), Brazilian Portuguese (você), German (du). Every language has the full journey: UI, questions, 78 card names and meanings, modal scenes, Clarity and Message decks, fortune cookie, timing text, question engine, About/Privacy, metadata.
- **URL strategy:** English stays at the root; other languages use a path prefix: `/ko`, `/ja`, `/es`, `/pt-br`, `/de`. Unknown prefixes and paths return a 404 in the page's language.
- **Old URLs:** `?lang=` links redirect with 301 to the language path (`?lang=ko` → `/ko/...`, `?lang=en` → root). `/en/...` redirects with 301 to the root. A shared `#result=` fragment survives the redirect. No redirect loops were found.
- **Canonical / hreflang / noindex:** every page has a self-canonical and the correct `<html lang>`. Only English and Korean are indexable: they carry hreflang (`en`, `ko`, `x-default` = English). Japanese, Spanish, Portuguese and German are `noindex, follow` with no hreflang until a person approves each translation (`INDEXABLE` in `lib/i18n.ts`).
- **Sitemap:** 222 URLs (111 pages × English and Korean); no unreviewed language is included. `robots.txt` allows everything and points to the sitemap.
- **Korean regression:** the beta-approved Korean output is unchanged. All 1,680 readings in the snapshot are identical; the timing, text, quality and consistency gates pass.
- **Text QC:** 76,080 generated reading strings per language pass the placeholder, empty-value, spacing and foreign-script checks for all six languages. Spanish and Portuguese article contractions (del/al, do/da/no/na) and German relative-clause commas are applied automatically.
- **Browser QC (desktop 1366 px, mobile 360–375 px):**
  - A full 3-card reading and a 1-card timing reading in six languages: 24/24 pass.
  - Home, card library, a major card, a minor card, two reading pages, fortune cookie, About and Privacy in six languages: 115/115 page checks pass.
  - These checked status, `lang`, canonical, noindex/hreflang policy, overflow, duplicate ids, console errors, foreign-script leaks, untranslated English, the card modal with Back, share-link reopen, and the language selector (keeps the page, keyboard reachable, labelled).
- **Disclosures:** About and Privacy in every language say Google AdSense ads are shown, with links to Google ad settings and Google's partner-sites policy.

### Open items (not done)

- Human review of Japanese, Spanish, Portuguese and German copy before removing noindex.
- An EU/UK consent banner (Google-certified CMP) is required for AdSense personalised ads before promoting the German and Spanish pages in the EEA/UK.
- AdSense iframes log Google's own report-only CSP warnings in the browser console; they come from third-party ad code, not from the site.
- Lint still reports the earlier rule types only (`require()` in Node scripts, setState on mount for hash/localStorage restore).
