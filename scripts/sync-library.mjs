#!/usr/bin/env node
/**
 * Build-time sync of the public msfi-library manifest.
 * No tokens. Override with LIBRARY_MANIFEST_URL / LIBRARY_FILES_BASE.
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const outPath = path.join(root, "src/data/library.json");
const fallbackPath = path.join(root, "src/data/library.fallback.json");

const DEFAULT_MANIFEST_URL =
  process.env.LIBRARY_MANIFEST_URL ||
  "https://raw.githubusercontent.com/Alpinschool/msfi-library/main/manifest.json";
const DEFAULT_FILES_BASE =
  process.env.LIBRARY_FILES_BASE ||
  "https://alpinschool.github.io/msfi-library";

async function fetchManifest(url) {
  const res = await fetch(url, {
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(30_000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.json();
}

function normalize(manifest, status, error) {
  return {
    source: manifest.source ?? "https://msfi.ir/DigitalLibrary",
    generated_by: manifest.generated_by,
    counts: manifest.counts ?? {
      listed: Array.isArray(manifest.files) ? manifest.files.length : 0,
      hosted: 0,
      unavailable_at_origin: 0,
    },
    files: Array.isArray(manifest.files) ? manifest.files : [],
    files_base: process.env.LIBRARY_FILES_BASE || DEFAULT_FILES_BASE,
    synced_at: new Date().toISOString(),
    sync_status: status,
    sync_error: error,
  };
}

async function main() {
  await mkdir(path.dirname(outPath), { recursive: true });
  let payload;
  try {
    const remote = await fetchManifest(DEFAULT_MANIFEST_URL);
    payload = normalize(remote, "ok");
    console.log(
      `Library sync ok: ${payload.files.length} files from ${DEFAULT_MANIFEST_URL}`,
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.warn(`Library sync failed (${message}); using fallback.`);
    try {
      const raw = await readFile(fallbackPath, "utf8");
      const fallback = JSON.parse(raw);
      payload = normalize(fallback, "fallback", message);
    } catch {
      payload = normalize(
        { source: DEFAULT_MANIFEST_URL, counts: { listed: 0, hosted: 0, unavailable_at_origin: 0 }, files: [] },
        "empty",
        message,
      );
    }
  }
  await writeFile(outPath, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
  // Keep fallback fresh when remote succeeds
  if (payload.sync_status === "ok") {
    await writeFile(fallbackPath, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
