import { describe, expect, it } from "vitest";

import { buildPosterFileName, DRTI_EXPORT_POSTER_ID } from "./poster";

describe("poster helpers", () => {
  it("builds a deterministic file name from the result code", () => {
    expect(buildPosterFileName("FVWD")).toBe("drti-FVWD-poster.png");
  });

  it("exports from the dedicated poster canvas id", () => {
    expect(DRTI_EXPORT_POSTER_ID).toBe("drti-poster-export");
  });
});
