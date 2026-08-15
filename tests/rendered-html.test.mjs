import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function readExportedPage(pathname) {
  return readFile(new URL(`../out/${pathname}`, import.meta.url), "utf8");
}

test("exports the Retro Boss landing page", async () => {
  const html = await readExportedPage("index.html");

  assert.match(html, /<title>Retro Boss — MunhraSoft Games<\/title>/i);
  assert.match(html, /YOU ARE THE BOSS/);
  assert.match(html, /DEFEND YOUR DUNGEON/);
  assert.match(html, /href="\/privacidade\/"/);
  assert.match(html, /property="og:image" content="https:\/\/retroboss\.munhra\.com\.br\/og\.png"/);
  assert.doesNotMatch(html, /react-loading-skeleton|Building your site/);
});

test("exports the public privacy policy", async () => {
  const html = await readExportedPage("privacidade/index.html");

  assert.match(html, /<title>Privacy Policy — Retro Boss<\/title>/i);
  assert.match(html, /Audience and age-range verification/);
  assert.match(html, /Google Mobile Ads SDK/);
  assert.match(html, /Optional Unity Analytics for adults/);
  assert.match(html, /munhrasoft\.play@gmail\.com/);
});
