const { existsSync, rmSync } = require("node:fs");
const { join } = require("node:path");

const nextDir = join(process.cwd(), ".next");

if (existsSync(nextDir)) {
  rmSync(nextDir, { force: true, recursive: true });
}
