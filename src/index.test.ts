import { describe, expect, it } from "vitest";
import * as core from "./index.js";

describe("@shady-ui/core baseline", () => {
  it("does not expose components before their APIs are designed", () => {
    expect(Object.keys(core)).toEqual([]);
  });
});
