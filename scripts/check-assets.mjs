// Fails when a referenced file is not in the repo; warns when the repo nears
// jsDelivr's package limits. No dependencies. Run: node scripts/check-assets.mjs
import { execFileSync } from 'node:child_process';
import { appendFileSync, readFileSync } from 'node:fs';
import { posix } from 'node:path';
import { pathToFileURL } from 'node:url';

const MB = 1_000_000;
// Limits, checked 2026-12-15.
// documented: https://github.com/jsdelivr/jsdelivr#restrictions
// A maintainer says existing GitHub files are served whatever the repo size and the
// 50 MB cap is on file listings only: https://github.com/jsdelivr/jsdelivr/issues/18544
export const LIMITS = { documented: 150 * MB, file: 20 * MB };
const WARN_AT = 0.9;

const HOSTED =
  /https?:\/\/(?:cdn\.jsdelivr\.net\/gh\/bricekevin\/sm-listing-img(?:@[^/\s"'<>]+)?|bricekevin\.github\.io\/sm-listing-img)\/([^\s"'<>()|,\\`]*)/g;
const ATTRIBUTE = /\b(?:src|href|poster)\s*=\s*["']([^"']+)["']/g;
const MARKDOWN_LINK = /\]\(\s*<?([^)\s>]+)/g;

/** Repo paths that `text`, the content of `file`, points at. */
export function references(file, text) {
  const found = [];
  const add = (raw) => {
    const path = raw.split(/[?#]/)[0];
    // A trailing slash is a base URL or a directory, not a file.
    if (path && !path.endsWith('/')) found.push(decodeURIComponent(path));
  };
  for (const [, path] of text.matchAll(HOSTED)) add(path);
  const relative = file.endsWith('.html') ? ATTRIBUTE : file.endsWith('.md') ? MARKDOWN_LINK : null;
  if (relative) {
    for (const [, value] of text.matchAll(relative)) {
      // Absolute URLs, site-root paths and anchors are not repo-relative.
      if (/^([a-z][a-z0-9+.-]*:|\/|#)/i.test(value)) continue;
      const path = value.split(/[?#]/)[0];
      if (path && !path.endsWith('/')) add(posix.join(posix.dirname(file), path));
    }
  }
  return found;
}

/** `sizes` maps each tracked path to its bytes. */
export function sizeReport(sizes) {
  const total = [...sizes.values()].reduce((sum, size) => sum + size, 0);
  const lines = [`Tracked files: ${sizes.size}, ${(total / MB).toFixed(1)} MB`];
  const warnings = [];
  const limit = LIMITS.documented;
  const room = (limit - total) / MB;
  lines.push(
    `jsDelivr documented package limit ${limit / MB} MB: ${((total / limit) * 100).toFixed(0)}% used, ` +
      (room >= 0 ? `${room.toFixed(1)} MB left` : `${(-room).toFixed(1)} MB over`),
  );
  if (total >= limit * WARN_AT) {
    warnings.push(
      `Repo is ${(total / MB).toFixed(1)} MB, ${total > limit ? 'over' : 'near'} the documented jsDelivr limit of ${limit / MB} MB`,
    );
  }
  for (const [path, size] of sizes) {
    if (size >= LIMITS.file * WARN_AT) {
      warnings.push(`${path} is ${(size / MB).toFixed(1)} MB (jsDelivr single-file limit ${LIMITS.file / MB} MB)`);
    }
  }
  return { lines, warnings };
}

function main() {
  const listing = execFileSync('git', ['ls-tree', '-r', '-l', '-z', 'HEAD'], { encoding: 'utf8', maxBuffer: 64 * MB });
  const sizes = new Map();
  for (const entry of listing.split('\0').filter(Boolean)) {
    const tab = entry.indexOf('\t');
    sizes.set(entry.slice(tab + 1), Number(entry.slice(0, tab).trim().split(/\s+/)[3]));
  }

  const referenced = new Map();
  for (const file of sizes.keys()) {
    if (!/\.(txt|csv|html|json|md)$/.test(file) || file.startsWith('docs/')) continue;
    for (const path of references(file, readFileSync(file, 'utf8'))) {
      if (!referenced.has(path)) referenced.set(path, file);
    }
  }
  const missing = [...referenced].filter(([path]) => !sizes.has(path));

  const { lines, warnings } = sizeReport(sizes);
  lines.unshift(`Referenced paths: ${referenced.size}, missing: ${missing.length}`);
  console.log(lines.join('\n'));
  for (const warning of warnings) console.log(`::warning::${warning}`);
  for (const [path, file] of missing) console.log(`::error file=${file}::Missing referenced file: ${path}`);
  if (process.env.GITHUB_STEP_SUMMARY) {
    const bullets = [...lines, ...missing.map(([path, file]) => `MISSING \`${path}\` (in ${file})`)];
    appendFileSync(process.env.GITHUB_STEP_SUMMARY, `## Assets\n\n${bullets.map((l) => `- ${l}`).join('\n')}\n`);
  }
  // No references at all means the patterns broke, not that the repo is clean.
  if (missing.length || !referenced.size) process.exitCode = 1;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) main();
