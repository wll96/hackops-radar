import { describe, expect, it } from "vitest";
import nextConfig from "../next.config";

describe("next config", () => {
  it("does not opt into unstable Next devtool experiments", () => {
    expect(nextConfig.experimental).toBeUndefined();
  });
});
