import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const proxyPath = path.join(root, "src", "proxy.ts");
const proxyBackup = path.join(root, "src", "proxy.ts.pagesbak");

const basePath =
  process.env.NEXT_PUBLIC_BASE_PATH ??
  "/GROUP-EMPLOYEE-ONBOARDING-INTERNAL-PORTAL";

if (fs.existsSync(proxyPath)) {
  fs.renameSync(proxyPath, proxyBackup);
}

let status = 1;

try {
  const result = spawnSync("npx", ["next", "build"], {
    stdio: "inherit",
    env: {
      ...process.env,
      STATIC_EXPORT: "true",
      NEXT_PUBLIC_BASE_PATH: basePath,
      NEXT_PUBLIC_STATIC_EXPORT: "true",
    },
    shell: process.platform === "win32",
  });
  status = result.status ?? 1;
} finally {
  if (fs.existsSync(proxyBackup)) {
    fs.renameSync(proxyBackup, proxyPath);
  }
}

process.exit(status);
