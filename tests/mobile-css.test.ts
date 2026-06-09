import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const css = readFileSync(join(process.cwd(), "src/app/globals.css"), "utf8");

describe("mobile CSS", () => {
  it("keeps checklist task buttons large enough for touch", () => {
    expect(css).toMatch(/\.taskButton\s*{[\s\S]*height:\s*44px;[\s\S]*width:\s*44px;/);
  });

  it("keeps form controls large enough for touch", () => {
    expect(css).toMatch(/input,\s*select,\s*textarea\s*{[^}]*min-height:\s*44px;/);
  });
});
