#!/usr/bin/env node
/**
 * approve-draft.mjs: Will's publish OK for one blog draft, from anywhere.
 *
 * Why: approval used to exist only in CAPCOM on Will's PC (capcom/src/buffalo.js
 * approveDraft). Will, 2026-12-08: a check mark from him on a draft card in
 * #blog-drafts is his OK to publish. Edwin (atlas) sees the reaction and fires
 * .github/workflows/approve-draft.yml with the slug; this script does the edit.
 *
 * What it does, and only this:
 *   1. Finds src/content/blog/<slug>.mdx. It must be draft: true.
 *   2. Writes approvedAt (replaced, never duplicated, appended last: the same
 *      shape CAPCOM writes). Who approved goes in the commit message, not the
 *      frontmatter, because the blog schema has no approvedBy field.
 *   3. A post with no publishedAt gets today's date, so "approve" means
 *      "publish now" for it, as CAPCOM does. A dated post keeps its date.
 *
 * It never flips draft:false itself. The workflow runs auto-publish.mjs right
 * after, so a post that is due goes out through the same gate as every other
 * post, season guard included, and a future-dated one waits for its date.
 *
 * Usage: node .github/scripts/approve-draft.mjs <slug> [approvedBy]
 * Writes GITHUB_OUTPUT: slug, publishedAt, due (true|false).
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const slug = String(process.argv[2] || "").trim();
const by = String(process.argv[3] || "Will (Discord check mark)").trim();
if (!/^[a-z0-9][a-z0-9-]*$/.test(slug)) {
  console.error(`approve-draft: bad slug "${slug}" (lowercase letters, digits and dashes only)`);
  process.exit(2);
}

const file = join(process.cwd(), "src/content/blog", `${slug}.mdx`);
if (!existsSync(file)) {
  console.error(`approve-draft: no post at src/content/blog/${slug}.mdx`);
  process.exit(3);
}

const raw = readFileSync(file, "utf8");
const fm = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
if (!fm) {
  console.error("approve-draft: no frontmatter found");
  process.exit(4);
}
let lines = fm[1].split(/\r?\n/);
if (!lines.some((l) => /^draft:\s*true\s*$/.test(l))) {
  console.error(`approve-draft: ${slug} is not a draft (no "draft: true"); nothing to approve`);
  process.exit(5);
}

const now = new Date().toISOString();
const today = now.slice(0, 10);
let publishedAt = (fm[1].match(/^publishedAt:\s*["']?(\d{4}-\d{2}-\d{2})/m) || [])[1] || null;
if (!publishedAt) {
  publishedAt = today;
  lines.push(`publishedAt: ${today}`);
}
lines = lines.filter((l) => !/^approvedAt:\s*/.test(l));
lines.push(`approvedAt: ${now}`);

writeFileSync(file, `---\n${lines.join("\n")}\n---${raw.slice(fm[0].length)}`, "utf8");

const due = publishedAt <= today;
console.log(`approve-draft: ${slug} approved by ${by} at ${now}; publishedAt ${publishedAt} (${due ? "due now" : "waits for its date"})`);
if (process.env.GITHUB_OUTPUT) {
  writeFileSync(process.env.GITHUB_OUTPUT, `slug=${slug}\npublishedAt=${publishedAt}\ndue=${due}\n`, { flag: "a" });
}
