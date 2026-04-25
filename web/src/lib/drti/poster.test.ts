import { describe, expect, it } from "vitest";

import { buildPosterFileName } from "./poster";

describe("poster helpers", () => {
  it("builds a deterministic file name from the result code", () => {
    expect(buildPosterFileName("FVWD")).toBe("drti-FVWD-poster.png");
  });
});
