import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const packageJson = JSON.parse(readFileSync(join(process.cwd(), "package.json"), "utf8")) as {
  scripts?: Record<string, string>;
};

describe("package scripts", () => {
  it("cleans Next build output before production builds", () => {
    expect(packageJson.scripts?.prebuild).toBe("node scripts/clean-next.cjs");
  });

  it("generates Next route types before type checking", () => {
    expect(packageJson.scripts?.typecheck).toBe("next typegen && tsc --noEmit");
  });
});
