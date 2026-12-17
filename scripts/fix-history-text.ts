// One-off fix for a factual error in the firm's History text: the firm was
// founded in 2006, so as of 2026 it's 20 years of practice, not 26 — the
// seeded historyHtml said "Twenty-six years" / "26 years" (inconsistent with
// the correct "20 Years of Excellence" anniversaryHeadline in the same
// settings row). Touches only the single site_settings row.
//
// Run with: npx tsx --env-file=.env.local scripts/fix-history-text.ts
import { db } from "../src/lib/db";
import { siteSettings } from "../src/lib/db/schema";
import { settingsSeed } from "./seed-data/settings";
import { eq } from "drizzle-orm";

async function main() {
  console.log("Fixing firm history text…");

  const rows = await db.select().from(siteSettings).limit(1);
  const row = rows[0];
  if (!row) {
    console.error("No site_settings row found — nothing to update.");
    return;
  }

  await db
    .update(siteSettings)
    .set({ historyHtml: settingsSeed.historyHtml })
    .where(eq(siteSettings.id, row.id));

  console.log("  ✓ historyHtml updated to read 'Twenty years' / '20 years of practice'");
  console.log("Done.");
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(() => process.exit(0));
