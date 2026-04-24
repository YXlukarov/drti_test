# DRTI Web App Design

## Overview

DRTI is a mobile-first, share-driven personality test web app for readers familiar with *Dragon Raja*. The product is positioned as a lightweight H5 experience rather than a traditional questionnaire site: users enter quickly, answer one question at a time, get an immediate result, and are encouraged to generate a shareable "academy archive" poster.

The content baseline for this product is [drti_龙族人格测试_产品文案与题库.md](E:\PythonProject\drti\drti_龙族人格测试_产品文案与题库.md). That file is the single source of truth for dimensions, questions, scoring, and result copy.

## Product Goals

- Deliver a smooth, mobile-first DRTI test flow for *Dragon Raja* fans.
- Make the result page feel accurate, collectible, and worth sharing.
- Turn the poster/long image into the primary community-spread asset.
- Keep the first version light: no accounts, no backend-heavy systems, no unnecessary features.

## Audience

- Primary users are readers already familiar with *Dragon Raja*.
- The product can assume audience familiarity with terms like Cassell College, bloodline tone, factions, and character archetypes.
- The result page should prioritize the 16-type personality copy itself over role mapping.

## Product Shape

Recommended approach: a lightweight share-oriented H5.

This is the best fit because it keeps the experience sharp:

- landing page drives immediate test start
- question flow is friction-light on mobile
- results appear immediately after question 24
- poster generation becomes the key sharing action

Other explored options such as a heavy lore landing site or a strong narrative wrapper were intentionally rejected for V1 because they increase scope and dilute completion/share rates.

## Core Flow

1. User lands on the home page.
2. User taps `开始测试`.
3. User answers 24 questions one at a time.
4. User can return to the previous question and revise answers.
5. User cannot proceed until the current question has been answered.
6. After question 24, the app immediately calculates and shows the result page.
7. User can generate a share poster/long image with one tap.

## Information Architecture

V1 should contain four core screens.

### 1. Home

Purpose: get the user into the test immediately.

Content:

- DRTI system mark
- main title for the personality archive test
- one short atmospheric line
- primary CTA: `开始测试`
- lightweight info chips: `24题`, `约3-5分钟`, `生成专属档案海报`

The home page should not preview all 16 types or include long explanation blocks.

### 2. Question Page

Purpose: maximize completion rate.

Content:

- question number
- total progress
- a thin progress bar
- one question prompt
- four vertically stacked answer cards
- `上一题` and `下一题`

Rules:

- one question per screen
- current question must be answered before moving forward
- previous answers persist when navigating back

### 3. Result Page

Purpose: give immediate recognition and prepare the user to share.

Content order:

- type code
- Chinese type name
- one-line tag
- condensed result summary
- full result copy
- mapped fields such as representative character, kotodama, academy tendency, social style, romance style
- primary CTA: `生成档案海报`
- secondary CTA: `重新测试`

### 4. Poster View

Purpose: generate a distribution-ready image, not a screenshot of the full result page.

Content:

- DRTI mark
- archive number / system dressing
- type code
- Chinese type name
- one-line tag
- a short summary excerpt
- subtle prompt to try DRTI

## Visual System

### Direction

Primary direction: `学院秘档极简版`

Secondary influence: a small amount of `角色卡面收藏感`

The visual mix should be approximately:

- 80% academy archive / classified dossier
- 20% anime-style collectible mood

This means the app should feel ordered, restrained, and institutional, while allowing the result area and poster to carry a slightly more "fated identity card" feeling.

### Tone Keywords

- cold order
- classified archive
- bloodline registry
- academy aesthetic
- restrained elegance
- screenshot-worthy

### Palette

- base background: dark blue-black or charcoal navy, not pure black
- primary accent: aged metallic gold
- secondary accent: deep muted red
- body text: soft off-white and cool gray

### Texture

- subtle paper grain
- light scan-line or archive print texture
- watermark numbers / seals
- no overly busy grunge

### Typography

- Chinese display type should feel literary and structured
- body copy should remain highly readable on phone screens
- English labels, codes, and archive numbers should use a mono or semi-mono style

### Components

- avoid soft candy-like rounded UI
- prefer hard-edged or slightly cut-corner cards
- use thin strokes, labels, field dividers, and archive-like framing
- selected states should rely on restrained highlight, not loud fills

### Motion

- lightweight only
- home: title fade-in, seal/mark reveal
- question transitions: quick slide or cross-fade
- result reveal: type code, title, and tag appear in sequence
- no long waiting animation before result display

## Screen-Level UI Notes

### Home Page

The home page should feel like opening an internal archive cover sheet.

Suggested structure:

- top system label: `DRTI // Dragon Raja Type Indicator`
- main title block
- one atmospheric line
- strong single CTA
- three short helper chips below

The background can carry a faint academy seal, file number, and muted red classified stamp.

### Question Page

This page should be the cleanest in the whole product.

Suggested structure:

- header with `Question 07` and `07 / 24`
- thin progress bar
- centered question block
- four answer cards
- sticky bottom nav with previous/next actions

Answer cards should:

- display option letters clearly
- support multi-line copy
- highlight selection immediately
- remain thumb-friendly on mobile

### Result Page

The top of the result page should be naturally shareable.

The hero area should emphasize:

- type code
- Chinese type title
- one-line tag

Below that:

- 2 to 4 sentence summary
- full personality analysis
- archive-style structured fields

### Poster

Poster layout should be split into three visual sections:

- top: dossier header / system identity
- middle: type code + type title + tag
- bottom: short summary + minimal archive metadata

The poster should not attempt to fit the full result copy.

## Content Strategy

All content should be derived from [drti_龙族人格测试_产品文案与题库.md](E:\PythonProject\drti\drti_龙族人格测试_产品文案与题库.md).

Recommended structured content layers:

- dimensions
- questions
- scoring mappings
- type results
- poster-specific summary excerpts

The full result page can use longer copy from the source document. The poster should use separately curated short summaries rather than truncating the full description.

## Technical Recommendation

Recommended stack:

- Next.js
- React
- Tailwind CSS

Why this stack:

- suitable for mobile-first multi-screen flow
- easy to manage question state and result routes
- convenient for later deployment and poster rendering workflows
- light enough for a content-first V1

Backend is not required for V1.

## Data Architecture

Keep content and UI logic separated.

Recommended data modules:

### `dimensions`

Stores:

- dimension pair key
- English labels
- Chinese explanations
- display order

### `questions`

Each question should include:

- `id`
- `module`
- `prompt`
- `options`
- `scoringMap`

### `types`

Each type should include:

- `code`
- `name`
- `tagline`
- `summary`
- `fullDescription`
- `representativeCharacter`
- `kotodama`
- `academyTendency`
- `socialStyle`
- `romanceStyle`

### `posterCopy`

Stores short excerpts tuned for poster generation.

## Interaction Rules

- one visible question at a time
- next action remains disabled until the user chooses an option
- previous question is editable
- answers persist while navigating
- result is shown immediately after completion
- no fake waiting or forced suspense interstitial

## Scoring Rules

Scoring should follow the source document exactly.

Core logic:

- each answer gives one point to two corresponding dimension letters
- final type is formed by the higher score in each dimension pair
- original dimension scores should be retained for future explanatory UI

Tie handling must be defined in code based on the source document and should not be improvised in UI logic.

## Poster Generation

V1 recommendation: client-side poster generation.

Preferred first implementation:

- render a dedicated high-resolution poster DOM
- convert it to an image for save/share

Reason:

- faster to build than a full canvas/SVG rendering engine
- enough for a text-heavy, design-driven first version

Fallback/upgrade path:

- move to canvas or SVG rendering later if fidelity issues appear

## State Persistence

V1 should preserve current progress in the browser during an unfinished session.

Recommended behavior:

- recover current answers after refresh
- allow resume after accidental close/reopen in the same browser
- clear saved progress after final result or explicit restart

## Error Handling

Key cases to support:

- block result access before all 24 questions are answered
- recover gracefully from refresh during test
- handle poster generation failure with a clear retry prompt
- avoid text overflow in long titles or summaries
- ensure all 16 types render safely in result and poster layouts

## Out of Scope for V1

Do not include the following in the first release:

- login / account system
- cloud save
- leaderboard
- comments / social feed
- type comparison tools
- branching story mode
- complex backend analytics stack

## Verification Priorities

The most important things to verify before release:

- all 24 questions can be completed smoothly on mobile
- previous/next navigation behaves correctly
- scoring output matches the source rules
- all 16 result pages map to the correct copy
- poster generation is legible and stable on mainstream phone sizes
- result page hero section feels worth screenshotting

## Launch Advice

Recommended release order:

1. build the complete V1 flow
2. validate on phones first
3. polish PC centering and responsive behavior
4. share with a small circle of *Dragon Raja* readers
5. use feedback to refine result hero copy and poster composition

## Final Product Definition

DRTI V1 is:

> A mobile-first, share-oriented personality test H5 for *Dragon Raja* fans, using a one-question-at-a-time flow, immediate result reveal, and an academy-archive poster as the main social sharing asset.

That definition should guide both implementation and future scope decisions.
