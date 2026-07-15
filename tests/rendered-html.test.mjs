import assert from "node:assert/strict";
import { access, readFile, stat } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the Agent Robotics OS product page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Agent Robotics OS/);
  assert.match(html, /Agent Robotics/);
  assert.match(html, /Operating System/);
  assert.match(html, /FIELD EPISODE 001/);
  assert.match(html, /OpenClaw/);
  assert.match(html, /Unitree G1/);
  assert.match(html, /Episode/);
  assert.match(html, /\/media\/task-intake\.mp4/);
  assert.match(html, /\/media\/autonomous-patrol\.mp4/);
  assert.match(html, /\/media\/mission-report\.mp4/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|Codex is working/i);
});

test("ships bilingual product content without starter preview code", async () => {
  const [page, layout, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(page, /type Language = "zh" \| "en"/);
  assert.match(page, /自然语言任务入口/);
  assert.match(page, /Natural-language task intake/);
  assert.match(page, /prefers-reduced-motion|aria-label|playsInline/);
  assert.match(layout, /Task Infrastructure for Deployable Robots/);
  assert.doesNotMatch(page, /SkeletonPreview|_sites-preview/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);

  await assert.rejects(access(new URL("../app/_sites-preview", import.meta.url)));
});

test("bundles web-sized local robot mission videos", async () => {
  const videos = [
    "task-intake.mp4",
    "autonomous-patrol.mp4",
    "mission-report.mp4",
  ];

  for (const video of videos) {
    const videoPath = new URL(`../public/media/${video}`, import.meta.url);
    const posterPath = new URL(`../public/media/${video.replace(".mp4", ".jpg")}`, import.meta.url);
    const [videoInfo, posterInfo] = await Promise.all([stat(videoPath), stat(posterPath)]);
    assert.ok(videoInfo.size > 100_000, `${video} should contain real footage`);
    assert.ok(videoInfo.size < 10_000_000, `${video} should remain web-sized`);
    assert.ok(posterInfo.size > 20_000, `${video} should have a useful poster`);
  }
});
