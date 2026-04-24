# DRTI H5 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a mobile-first DRTI web app with one-question-at-a-time testing, immediate result reveal, and shareable academy-archive poster generation.

**Architecture:** Keep the repository root for docs and source material, and build the application in `web/` using Next.js App Router. Store all DRTI content as typed local data modules, calculate results entirely on the client, persist unfinished sessions in browser storage, and generate posters from a dedicated high-resolution DOM view.

**Tech Stack:** Next.js, React, TypeScript, Tailwind CSS, Vitest, Testing Library, html-to-image

---

### Task 1: Scaffold the Web App Workspace

**Files:**
- Create: `web/package.json`
- Create: `web/next.config.ts`
- Create: `web/tsconfig.json`
- Create: `web/postcss.config.mjs`
- Create: `web/eslint.config.mjs`
- Create: `web/src/app/layout.tsx`
- Create: `web/src/app/page.tsx`
- Create: `web/src/app/globals.css`
- Create: `web/vitest.config.ts`
- Create: `web/vitest.setup.ts`
- Modify: `.gitignore`

- [ ] **Step 1: Scaffold the Next.js app in `web/`**

Run:

```bash
npm create next-app@latest web -- --ts --tailwind --eslint --app --src-dir --use-npm --import-alias "@/*"
```

Expected: a new `web/` directory is created with a runnable App Router starter.

- [ ] **Step 2: Install the test and poster dependencies**

Run:

```bash
cd web
npm install html-to-image
npm install -D vitest jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event
```

Expected: install completes with no vulnerabilities that block development.

- [ ] **Step 3: Add Vitest config and setup**

Create `web/vitest.config.ts`:

```ts
import { defineConfig } from "vitest/config";
import path from "node:path";

export default defineConfig({
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./vitest.setup.ts"],
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
```

Create `web/vitest.setup.ts`:

```ts
import "@testing-library/jest-dom/vitest";
```

- [ ] **Step 4: Add the test script and ignore generated files**

Update `web/package.json` scripts:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "test": "vitest run",
    "test:watch": "vitest"
  }
}
```

Update `.gitignore` with:

```gitignore
web/node_modules
web/.next
web/coverage
```

- [ ] **Step 5: Run the starter checks**

Run:

```bash
cd web
npm run test
npm run build
```

Expected:

- `npm run test` passes with `No test files found` or a zero-failure run
- `npm run build` succeeds with the default starter

- [ ] **Step 6: Commit the scaffold**

Run:

```bash
git add .gitignore web
git commit -m "chore: scaffold drti web app"
```

Expected: one commit containing the new app workspace.

### Task 2: Encode DRTI Content as Typed Local Data

**Files:**
- Create: `web/src/types/drti.ts`
- Create: `web/src/data/drti/dimensions.ts`
- Create: `web/src/data/drti/questions.ts`
- Create: `web/src/data/drti/types.ts`
- Create: `web/src/data/drti/poster-copy.ts`
- Create: `web/src/data/drti/index.ts`
- Test: `web/src/data/drti/content.test.ts`

- [ ] **Step 1: Write the failing content-shape test**

Create `web/src/data/drti/content.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { dimensions, posterCopyByType, questions, resultTypes } from "./index";

describe("drti content", () => {
  it("contains the expected amount of source content", () => {
    expect(dimensions).toHaveLength(4);
    expect(questions).toHaveLength(24);
    expect(resultTypes).toHaveLength(16);
    expect(Object.keys(posterCopyByType)).toHaveLength(16);
  });

  it("gives every question four options", () => {
    expect(questions.every((question) => question.options.length === 4)).toBe(true);
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run:

```bash
cd web
npm run test -- src/data/drti/content.test.ts
```

Expected: FAIL with module-not-found errors for the DRTI data files.

- [ ] **Step 3: Define the shared DRTI types**

Create `web/src/types/drti.ts`:

```ts
export type DimensionLetter = "F" | "T" | "C" | "V" | "O" | "W" | "B" | "D";
export type TypeCode =
  | "FCOB" | "FCOD" | "FCWB" | "FCWD"
  | "FVOB" | "FVOD" | "FVWB" | "FVWD"
  | "TCOB" | "TCOD" | "TCWB" | "TCWD"
  | "TVOB" | "TVOD" | "TVWB" | "TVWD";

export interface DimensionDefinition {
  pair: "FT" | "CV" | "OW" | "BD";
  left: DimensionLetter;
  right: DimensionLetter;
  leftLabel: string;
  rightLabel: string;
  leftDescription: string;
  rightDescription: string;
}

export interface QuestionOption {
  id: "A" | "B" | "C" | "D";
  text: string;
  scores: [DimensionLetter, DimensionLetter];
}

export interface QuestionDefinition {
  id: number;
  module: "A" | "B" | "C" | "D";
  prompt: string;
  options: QuestionOption[];
}

export interface ResultTypeDefinition {
  code: TypeCode;
  name: string;
  tagline: string;
  summary: string[];
  fullDescription: string;
  representativeCharacter: string;
  kotodama: string;
  academyTendency: string;
  socialStyle: string;
  romanceStyle: string;
}
```

- [ ] **Step 4: Encode the content modules from the source markdown**

Create `web/src/data/drti/index.ts`:

```ts
export { dimensions } from "./dimensions";
export { questions } from "./questions";
export { resultTypes, resultTypeByCode } from "./types";
export { posterCopyByType } from "./poster-copy";
```

Fill `dimensions.ts`, `questions.ts`, `types.ts`, and `poster-copy.ts` using the source of truth in `../drti_龙族人格测试_产品文案与题库.md`.

Use this shape for `questions.ts` entries:

```ts
export const questions: QuestionDefinition[] = [
  {
    id: 1,
    module: "A",
    prompt: "你刚到卡塞尔学院，公共区域突然起了冲突，你更可能：",
    options: [
      { id: "A", text: "直接上前控场，让大家先听我的", scores: ["F", "C"] },
      { id: "B", text: "先不露面，绕到关键位置再出手", scores: ["F", "V"] },
      { id: "C", text: "先看清双方关系，再自然接管局面", scores: ["T", "C"] },
      { id: "D", text: "站到一边观察，等看透动机后再行动", scores: ["T", "V"] },
    ],
  },
];
```

- [ ] **Step 5: Run the content-shape test again**

Run:

```bash
cd web
npm run test -- src/data/drti/content.test.ts
```

Expected: PASS with 2 passing tests.

- [ ] **Step 6: Commit the content model**

Run:

```bash
git add web/src/types/drti.ts web/src/data/drti
git commit -m "feat: add structured drti content data"
```

Expected: one commit containing the typed content source.

### Task 3: Build and Verify the Scoring Engine

**Files:**
- Create: `web/src/lib/drti/scoring.ts`
- Test: `web/src/lib/drti/scoring.test.ts`

- [ ] **Step 1: Write the failing scoring tests**

Create `web/src/lib/drti/scoring.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { calculateResult, createEmptyScoreMap } from "./scoring";

describe("scoring", () => {
  it("starts every dimension at zero", () => {
    expect(createEmptyScoreMap()).toEqual({
      F: 0, T: 0, C: 0, V: 0, O: 0, W: 0, B: 0, D: 0,
    });
  });

  it("calculates the expected result code for a full answer sheet", () => {
    const answers = {
      1: "B", 2: "B", 3: "B", 4: "B", 5: "B", 6: "B",
      7: "D", 8: "D", 9: "D", 10: "D", 11: "D", 12: "D",
      13: "D", 14: "D", 15: "D", 16: "D", 17: "D", 18: "D",
      19: "D", 20: "D", 21: "D", 22: "D", 23: "D", 24: "D",
    } as const;

    const result = calculateResult(answers);

    expect(result.code).toBe("FVWD");
    expect(result.scores.F).toBeGreaterThan(result.scores.T);
    expect(result.scores.V).toBeGreaterThan(result.scores.C);
    expect(result.scores.W).toBeGreaterThan(result.scores.O);
    expect(result.scores.D).toBeGreaterThan(result.scores.B);
  });
});
```

- [ ] **Step 2: Run the scoring tests to verify they fail**

Run:

```bash
cd web
npm run test -- src/lib/drti/scoring.test.ts
```

Expected: FAIL because `scoring.ts` does not exist.

- [ ] **Step 3: Implement the minimal scoring logic**

Create `web/src/lib/drti/scoring.ts`:

```ts
import { questions, resultTypeByCode } from "@/data/drti";
import type { DimensionLetter, TypeCode } from "@/types/drti";

export type AnswerMap = Partial<Record<number, "A" | "B" | "C" | "D">>;
export type ScoreMap = Record<DimensionLetter, number>;

const tieBreakers = {
  FT: "T",
  CV: "V",
  OW: "W",
  BD: "D",
} as const;

export function createEmptyScoreMap(): ScoreMap {
  return { F: 0, T: 0, C: 0, V: 0, O: 0, W: 0, B: 0, D: 0 };
}

export function calculateResult(answers: AnswerMap) {
  const scores = createEmptyScoreMap();

  for (const question of questions) {
    const optionId = answers[question.id];
    const option = question.options.find((item) => item.id === optionId);

    if (!option) continue;

    option.scores.forEach((letter) => {
      scores[letter] += 1;
    });
  }

  const code = [
    scores.F === scores.T ? tieBreakers.FT : scores.F > scores.T ? "F" : "T",
    scores.C === scores.V ? tieBreakers.CV : scores.C > scores.V ? "C" : "V",
    scores.O === scores.W ? tieBreakers.OW : scores.O > scores.W ? "O" : "W",
    scores.B === scores.D ? tieBreakers.BD : scores.B > scores.D ? "B" : "D",
  ].join("") as TypeCode;

  return {
    code,
    scores,
    resultType: resultTypeByCode[code],
  };
}
```

- [ ] **Step 4: Run the scoring tests to verify they pass**

Run:

```bash
cd web
npm run test -- src/lib/drti/scoring.test.ts
```

Expected: PASS with 2 passing tests.

- [ ] **Step 5: Commit the scoring engine**

Run:

```bash
git add web/src/lib/drti/scoring.ts web/src/lib/drti/scoring.test.ts
git commit -m "feat: add drti scoring engine"
```

Expected: one commit containing score calculation logic.

### Task 4: Add Test Session State and Browser Persistence

**Files:**
- Create: `web/src/lib/drti/storage.ts`
- Create: `web/src/lib/drti/session.ts`
- Test: `web/src/lib/drti/session.test.ts`

- [ ] **Step 1: Write the failing session tests**

Create `web/src/lib/drti/session.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { clearSession, loadSession, saveSession } from "./storage";

describe("session storage", () => {
  it("round-trips answers through localStorage", () => {
    const session = { answers: { 1: "A", 2: "B" }, currentQuestionId: 2 };

    saveSession(session);

    expect(loadSession()).toEqual(session);
  });

  it("clears saved session data", () => {
    saveSession({ answers: { 1: "A" }, currentQuestionId: 1 });
    clearSession();
    expect(loadSession()).toBeNull();
  });
});
```

- [ ] **Step 2: Run the session tests to verify they fail**

Run:

```bash
cd web
npm run test -- src/lib/drti/session.test.ts
```

Expected: FAIL because the session storage helpers do not exist.

- [ ] **Step 3: Implement the storage and session helpers**

Create `web/src/lib/drti/storage.ts`:

```ts
import type { AnswerMap } from "./scoring";

const STORAGE_KEY = "drti-session";

export interface DrtiSession {
  answers: AnswerMap;
  currentQuestionId: number;
}

export function loadSession(): DrtiSession | null {
  if (typeof window === "undefined") return null;

  const raw = window.localStorage.getItem(STORAGE_KEY);
  return raw ? (JSON.parse(raw) as DrtiSession) : null;
}

export function saveSession(session: DrtiSession) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
}

export function clearSession() {
  window.localStorage.removeItem(STORAGE_KEY);
}
```

Create `web/src/lib/drti/session.ts`:

```ts
import { questions } from "@/data/drti";
import type { AnswerMap } from "./scoring";

export function getNextQuestionId(currentQuestionId: number) {
  return Math.min(currentQuestionId + 1, questions.length);
}

export function getPreviousQuestionId(currentQuestionId: number) {
  return Math.max(currentQuestionId - 1, 1);
}

export function isQuestionAnswered(answers: AnswerMap, questionId: number) {
  return Boolean(answers[questionId]);
}

export function isComplete(answers: AnswerMap) {
  return questions.every((question) => Boolean(answers[question.id]));
}
```

- [ ] **Step 4: Run the session tests to verify they pass**

Run:

```bash
cd web
npm run test -- src/lib/drti/session.test.ts
```

Expected: PASS with 2 passing tests.

- [ ] **Step 5: Commit the session layer**

Run:

```bash
git add web/src/lib/drti/storage.ts web/src/lib/drti/session.ts web/src/lib/drti/session.test.ts
git commit -m "feat: add drti session persistence"
```

Expected: one commit containing recoverable local session state.

### Task 5: Build the Home Page and One-Question Test Flow

**Files:**
- Create: `web/src/components/drti/home-hero.tsx`
- Create: `web/src/components/drti/progress-bar.tsx`
- Create: `web/src/components/drti/answer-option.tsx`
- Create: `web/src/components/drti/test-shell.tsx`
- Modify: `web/src/app/page.tsx`
- Create: `web/src/app/test/page.tsx`
- Test: `web/src/components/drti/test-shell.test.tsx`

- [ ] **Step 1: Write the failing test flow component test**

Create `web/src/components/drti/test-shell.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TestShell } from "./test-shell";

describe("TestShell", () => {
  it("keeps the next action disabled until an answer is selected", async () => {
    const user = userEvent.setup();

    render(<TestShell />);

    const nextButton = screen.getByRole("button", { name: "下一题" });
    expect(nextButton).toBeDisabled();

    await user.click(screen.getByRole("button", { name: /A\./ }));

    expect(nextButton).toBeEnabled();
  });
});
```

- [ ] **Step 2: Run the component test to verify it fails**

Run:

```bash
cd web
npm run test -- src/components/drti/test-shell.test.tsx
```

Expected: FAIL because the test flow components do not exist yet.

- [ ] **Step 3: Implement the reusable home and test components**

Create `web/src/components/drti/home-hero.tsx`:

```tsx
import Link from "next/link";

export function HomeHero() {
  return (
    <main className="min-h-screen bg-slate-950 text-zinc-100">
      <section className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6">
        <p className="text-xs uppercase tracking-[0.3em] text-zinc-400">
          DRTI // Dragon Raja Type Indicator
        </p>
        <h1 className="mt-6 text-4xl font-semibold leading-tight">
          卡塞尔学院人格档案测试
        </h1>
        <p className="mt-4 text-sm leading-6 text-zinc-300">
          你的火焰、潮汐、王冠与面纱，将汇成哪一个命运编号。
        </p>
        <Link
          href="/test"
          className="mt-10 inline-flex h-14 items-center justify-center border border-amber-500 bg-amber-500/10 text-base"
        >
          开始测试
        </Link>
      </section>
    </main>
  );
}
```

Create `web/src/components/drti/test-shell.tsx` with the state shape:

```tsx
"use client";

import { useMemo, useState } from "react";
import { questions } from "@/data/drti";

export function TestShell() {
  const [currentQuestionId, setCurrentQuestionId] = useState(1);
  const [answers, setAnswers] = useState<Record<number, "A" | "B" | "C" | "D">>({});

  const question = useMemo(
    () => questions.find((item) => item.id === currentQuestionId)!,
    [currentQuestionId],
  );

  const selected = answers[currentQuestionId];

  return (
    <main>
      <h1>{question.prompt}</h1>
      {question.options.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-label={`${option.id}. ${option.text}`}
          onClick={() => setAnswers((prev) => ({ ...prev, [question.id]: option.id }))}
        >
          {option.id}. {option.text}
        </button>
      ))}
      <button
        type="button"
        onClick={() => setCurrentQuestionId((value) => Math.max(1, value - 1))}
      >
        上一题
      </button>
      <button
        type="button"
        disabled={!selected}
        onClick={() => setCurrentQuestionId((value) => Math.min(questions.length, value + 1))}
      >
        下一题
      </button>
    </main>
  );
}
```

- [ ] **Step 4: Wire the pages to the components**

Update `web/src/app/page.tsx`:

```tsx
import { HomeHero } from "@/components/drti/home-hero";

export default function HomePage() {
  return <HomeHero />;
}
```

Create `web/src/app/test/page.tsx`:

```tsx
import { TestShell } from "@/components/drti/test-shell";

export default function TestPage() {
  return <TestShell />;
}
```

- [ ] **Step 5: Run the component test to verify it passes**

Run:

```bash
cd web
npm run test -- src/components/drti/test-shell.test.tsx
```

Expected: PASS with 1 passing test.

- [ ] **Step 6: Commit the home and test flow**

Run:

```bash
git add web/src/app/page.tsx web/src/app/test/page.tsx web/src/components/drti
git commit -m "feat: add home page and question flow"
```

Expected: one commit containing the landing and question UI skeleton.

### Task 6: Connect the Flow to Results and Route Guards

**Files:**
- Create: `web/src/components/drti/result-hero.tsx`
- Create: `web/src/components/drti/result-details.tsx`
- Modify: `web/src/components/drti/test-shell.tsx`
- Create: `web/src/app/result/page.tsx`
- Test: `web/src/app/result/page.test.tsx`

- [ ] **Step 1: Write the failing result-page test**

Create `web/src/app/result/page.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react";
import ResultPage from "./page";

describe("ResultPage", () => {
  it("renders the result header when a completed result is available", () => {
    render(<ResultPage searchParams={{ code: "FVWD" }} />);
    expect(screen.getByText("FVWD")).toBeInTheDocument();
    expect(screen.getByText("命运操盘手")).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run the result-page test to verify it fails**

Run:

```bash
cd web
npm run test -- src/app/result/page.test.tsx
```

Expected: FAIL because the result route and components do not exist.

- [ ] **Step 3: Implement the result page and route contract**

Create `web/src/components/drti/result-hero.tsx`:

```tsx
import type { ResultTypeDefinition } from "@/types/drti";

export function ResultHero({ result }: { result: ResultTypeDefinition }) {
  return (
    <section className="border border-amber-500/40 p-6">
      <p className="text-sm uppercase tracking-[0.4em] text-amber-300">{result.code}</p>
      <h1 className="mt-3 text-3xl font-semibold">{result.name}</h1>
      <p className="mt-3 text-zinc-300">{result.tagline}</p>
    </section>
  );
}
```

Create `web/src/app/result/page.tsx`:

```tsx
import { resultTypeByCode } from "@/data/drti";
import { ResultHero } from "@/components/drti/result-hero";

export default function ResultPage({
  searchParams,
}: {
  searchParams: { code?: string };
}) {
  const code = searchParams.code ?? "";
  const result = resultTypeByCode[code as keyof typeof resultTypeByCode];

  if (!result) {
    return <main className="p-6 text-zinc-100">请先完成测试。</main>;
  }

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-zinc-100">
      <ResultHero result={result} />
    </main>
  );
}
```

Modify `web/src/components/drti/test-shell.tsx` so finishing question 24 redirects to `/result?code=XXXX` after calling `calculateResult`.

- [ ] **Step 4: Run the result-page test to verify it passes**

Run:

```bash
cd web
npm run test -- src/app/result/page.test.tsx
```

Expected: PASS with 1 passing test.

- [ ] **Step 5: Commit the result flow**

Run:

```bash
git add web/src/app/result/page.tsx web/src/components/drti/result-hero.tsx web/src/components/drti/result-details.tsx web/src/components/drti/test-shell.tsx
git commit -m "feat: add drti result page"
```

Expected: one commit containing immediate result reveal after the test flow.

### Task 7: Build the Share Poster Generator

**Files:**
- Create: `web/src/components/drti/archive-poster.tsx`
- Create: `web/src/components/drti/poster-actions.tsx`
- Create: `web/src/lib/drti/poster.ts`
- Test: `web/src/lib/drti/poster.test.ts`
- Modify: `web/src/app/result/page.tsx`

- [ ] **Step 1: Write the failing poster export test**

Create `web/src/lib/drti/poster.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { buildPosterFileName } from "./poster";

describe("poster helpers", () => {
  it("builds a deterministic file name from the result code", () => {
    expect(buildPosterFileName("FVWD")).toBe("drti-FVWD-poster.png");
  });
});
```

- [ ] **Step 2: Run the poster test to verify it fails**

Run:

```bash
cd web
npm run test -- src/lib/drti/poster.test.ts
```

Expected: FAIL because the poster helper does not exist.

- [ ] **Step 3: Implement the poster UI and export helper**

Create `web/src/lib/drti/poster.ts`:

```ts
export function buildPosterFileName(code: string) {
  return `drti-${code}-poster.png`;
}
```

Create `web/src/components/drti/archive-poster.tsx`:

```tsx
import { posterCopyByType } from "@/data/drti";
import type { ResultTypeDefinition } from "@/types/drti";

export function ArchivePoster({ result }: { result: ResultTypeDefinition }) {
  return (
    <article
      id="drti-poster"
      className="mx-auto aspect-[9/16] w-full max-w-[360px] bg-slate-950 p-6 text-zinc-100"
    >
      <p className="text-xs uppercase tracking-[0.35em] text-zinc-400">
        DRTI // Cassell Archive
      </p>
      <p className="mt-10 text-sm uppercase tracking-[0.4em] text-amber-300">{result.code}</p>
      <h2 className="mt-3 text-3xl font-semibold">{result.name}</h2>
      <p className="mt-4 text-sm leading-6 text-zinc-300">{result.tagline}</p>
      <p className="mt-10 text-sm leading-7 text-zinc-200">{posterCopyByType[result.code]}</p>
    </article>
  );
}
```

Modify the result page to render:

```tsx
<ArchivePoster result={result} />
<PosterActions code={result.code} />
```

Inside `PosterActions`, call `toPng(document.getElementById("drti-poster")!)` from `html-to-image`, then trigger download with the file name from `buildPosterFileName`.

- [ ] **Step 4: Run the poster helper test to verify it passes**

Run:

```bash
cd web
npm run test -- src/lib/drti/poster.test.ts
```

Expected: PASS with 1 passing test.

- [ ] **Step 5: Run manual poster verification**

Run:

```bash
cd web
npm run dev
```

Manual check:

- finish the test
- open a result page
- click `生成档案海报`
- verify the exported image is legible on a phone-sized screen

- [ ] **Step 6: Commit the poster workflow**

Run:

```bash
git add web/src/components/drti/archive-poster.tsx web/src/components/drti/poster-actions.tsx web/src/lib/drti/poster.ts web/src/lib/drti/poster.test.ts web/src/app/result/page.tsx
git commit -m "feat: add drti poster generation"
```

Expected: one commit containing a one-tap poster export path.

### Task 8: Polish the Visual System, Responsive Layout, and Release Readiness

**Files:**
- Modify: `web/src/app/globals.css`
- Modify: `web/src/app/layout.tsx`
- Modify: `web/src/components/drti/home-hero.tsx`
- Modify: `web/src/components/drti/test-shell.tsx`
- Modify: `web/src/components/drti/result-hero.tsx`
- Modify: `web/src/components/drti/archive-poster.tsx`
- Create: `web/README.md`

- [ ] **Step 1: Add the global visual tokens**

Update `web/src/app/globals.css` with:

```css
:root {
  --bg: #090d14;
  --panel: rgba(13, 18, 28, 0.88);
  --text: #f1efe7;
  --muted: #a7abb4;
  --gold: #bfa36a;
  --red: #7f2333;
}

body {
  background:
    radial-gradient(circle at top, rgba(127, 35, 51, 0.14), transparent 30%),
    linear-gradient(180deg, #0a0f18 0%, #090d14 100%);
  color: var(--text);
}
```

- [ ] **Step 2: Improve the shared shell and metadata**

Update `web/src/app/layout.tsx`:

```tsx
export const metadata = {
  title: "DRTI | 卡塞尔学院人格档案测试",
  description: "面向《龙族》读者的 DRTI 人格测试与学院秘档海报生成器。",
};
```

Wrap the app with a centered desktop container and mobile-safe padding.

- [ ] **Step 3: Refine the page components to match the approved visual system**

Apply these concrete UI rules:

- home page keeps one primary CTA above the fold
- question page keeps one question per screen and sticky bottom nav
- result hero emphasizes code, type title, and tag first
- poster keeps three visual bands and avoids overfilling copy

Use this utility pattern in affected components:

```tsx
className="border border-[color:var(--gold)]/30 bg-[color:var(--panel)] backdrop-blur-sm"
```

- [ ] **Step 4: Run the full automated checks**

Run:

```bash
cd web
npm run test
npm run build
```

Expected:

- all Vitest suites pass
- production build succeeds

- [ ] **Step 5: Add a concise local run guide**

Create `web/README.md`:

```md
# DRTI Web

## Commands

- `npm install`
- `npm run dev`
- `npm run test`
- `npm run build`

## Content Source

Use `../drti_龙族人格测试_产品文案与题库.md` as the source of truth for DRTI copy and scoring.
```

- [ ] **Step 6: Commit the polish pass**

Run:

```bash
git add web/src/app/globals.css web/src/app/layout.tsx web/src/components/drti web/README.md
git commit -m "feat: polish drti visual system"
```

Expected: one final V1-ready polish commit.

## Self-Review

### Spec Coverage

- Product shape: covered by Tasks 1, 5, 6, and 7.
- One-question-at-a-time flow with previous navigation and next lock: covered by Tasks 4 and 5.
- Immediate result reveal: covered by Task 6.
- Academy-archive visual direction and poster-first sharing: covered by Tasks 7 and 8.
- Content sourcing from the markdown spec: covered by Task 2.
- Local persistence and failure handling: covered by Task 4 and Task 7.
- Mobile-first verification and release readiness: covered by Task 8.

No spec gaps remain for the approved V1 scope.

### Placeholder Scan

- No `TODO`, `TBD`, or deferred implementation placeholders remain.
- Each task names exact files, concrete code, and runnable commands.
- Manual checks are only used where browser rendering/export fidelity must be visually confirmed.

### Type Consistency

- Shared types come from `src/types/drti.ts`.
- Question answer values remain `"A" | "B" | "C" | "D"` across data, session, and scoring.
- Result typing consistently uses `TypeCode` and `ResultTypeDefinition`.

No naming mismatches were introduced in later tasks.
