#!/usr/bin/env node
/**
 * draft-card.mjs: prints the Discord webhook JSON for one blog draft card.
 *
 * One card per draft (2026-12-08) so Will's check mark on a card approves
 * exactly that post: Edwin reads the reaction, takes the slug from the footer
 * ("slug: <slug>", a fixed format, do not reword it) and fires
 * .github/workflows/approve-draft.yml.
 *
 * Env: SLUG (required unless CARD=low-ideas), MODE (topic|buffer), TOPIC,
 *      QUEUED. Prints JSON to stdout for `curl --data @-`.
 */
import { readFileSync } from "node:fs";

const username = "Captain's Cottage";

if (process.env.CARD === "low-ideas") {
  process.stdout.write(JSON.stringify({
    username,
    content: ":warning: Calendar is low on idea slots: drafted what was available. Add topics (or have the editor propose) to hold the buffer at 5.",
  }));
  process.exit(0);
}

const slug = String(process.env.SLUG || "").trim();
if (!slug) { console.error("draft-card: SLUG is required"); process.exit(2); }

let fm = "";
try {
  const raw = readFileSync(`src/content/blog/${slug}.mdx`, "utf8");
  fm = (raw.match(/^---\r?\n([\s\S]*?)\r?\n---/) || [])[1] || "";
} catch { /* card still posts with the slug alone */ }
const field = (k) => {
  const m = fm.match(new RegExp(`^${k}:\\s*(.*)$`, "m"));
  return m ? m[1].trim().replace(/^["']|["']$/g, "") : "";
};
const title = field("title") || slug;
const at = (field("publishedAt").match(/\d{4}-\d{2}-\d{2}/) || [])[0] || "no date";

const why = process.env.MODE === "topic"
  ? `Drafted now, as asked: ${process.env.TOPIC || ""}`.trim()
  : `Drafted to keep your review buffer topped up (${process.env.QUEUED || "?"} queued to publish).`;

process.stdout.write(JSON.stringify({
  username,
  embeds: [{
    title: `Draft ready: ${title}`,
    url: `https://github.com/willrphillips/captainscottage/blob/main/src/content/blog/${slug}.mdx`,
    description: `${why}\nPublishes ${at} once approved. Draft and gated until then.\n\nReact with :white_check_mark: to approve and publish.`,
    color: 1452349,
    footer: { text: `slug: ${slug}` },
  }],
}));
