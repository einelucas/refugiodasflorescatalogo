import { spawnSync } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";
import { resolve } from "node:path";

async function migrate() {
  const env = { ...process.env };
  // Neon transaction pooling is not suitable for session-level migration locks.
  if (env.DIRECT_URL) {
    const url = new URL(env.DIRECT_URL);
    if (url.hostname.endsWith(".neon.tech") && url.hostname.includes("-pooler.")) {
      url.hostname = url.hostname.replace("-pooler.", ".");
      url.searchParams.delete("pgbouncer");
      env.DIRECT_URL = url.toString();
    }
  }

  const maxAttempts = 5;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    // A read-only status check avoids acquiring a migration lock on UI-only deploys.
    // Prisma returns zero only when the migration history is up to date.
    const status = spawnSync(process.execPath, [
      resolve("node_modules/prisma/build/index.js"), "migrate", "status",
    ], { env, encoding: "utf8" });
    if (status.error) throw status.error;
    if (status.status === 0) {
      process.stdout.write(status.stdout ?? "");
      process.stderr.write(status.stderr ?? "");
      console.log("Database migration history is up to date.");
      return;
    }

    const result = spawnSync(process.execPath, [
      resolve("node_modules/prisma/build/index.js"), "migrate", "deploy",
    ], { env, encoding: "utf8" });
    process.stdout.write(result.stdout ?? "");
    process.stderr.write(result.stderr ?? "");
    if (result.error) throw result.error;
    if (result.status === 0) return;

    const output = (result.stdout ?? "") + (result.stderr ?? "");
    const lockTimeout = /P1002/.test(output) && /advisory lock/i.test(output);
    if (!lockTimeout || attempt === maxAttempts) {
      process.exitCode = result.status ?? 1;
      return;
    }
    const wait = 3000 * attempt;
    console.warn(`Migration lock is busy; retrying in ${wait / 1000}s (${attempt}/${maxAttempts}).`);
    await delay(wait);
  }
}

migrate().catch((error: unknown) => {
  // Do not log connection URLs or other environment secrets.
  console.error("Unable to start database migration.", error instanceof Error ? error.name : "");
  process.exitCode = 1;
});
