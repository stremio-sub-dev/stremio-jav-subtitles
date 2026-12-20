"use strict";

const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const readmePath = path.join(root, "README.md");
const docPath = path.join(root, "docs", "2026-12-20-JAV50管线接入待办与维护周期.md");
const staleDocPath = path.join(root, "docs", "2026-12-20-并入JAV50管线与维护周期.md");

const completedIntegrationClaims = [
  "已并入 JAV50",
  "已并入JAV50",
  "统一负责",
  "每日/每周随 JAV50 管线汇报",
  "每周随 JAV50 周报一起执行",
  "每周把站点状态、最近提交和广告收入摘要随 JAV50 周报一起回报",
];

function readUtf8(filePath) {
  return fs.readFileSync(filePath, "utf8");
}

test("documentation does not claim JAV50 reporting integration is complete", () => {
  assert.ok(fs.existsSync(readmePath), "README.md 必须存在");
  assert.ok(fs.existsSync(docPath), "JAV50 接入待办说明必须存在");
  assert.strictEqual(
    fs.existsSync(staleDocPath),
    false,
    "不得保留以“并入JAV50管线”命名的说明文件，避免继续暗示接入已完成",
  );

  const readme = readUtf8(readmePath);
  const doc = readUtf8(docPath);

  for (const claim of completedIntegrationClaims) {
    assert.strictEqual(
      readme.includes(claim),
      false,
      `README.md 不得声称接入已完成：“${claim}”`,
    );
    assert.strictEqual(
      doc.includes(claim),
      false,
      `说明文档不得声称接入已完成：“${claim}”`,
    );
  }

  assert.match(readme, /尚未接入 JAV50/);
  assert.match(doc, /尚未接入 JAV50/);
});

test("documentation records the concrete JAV50 handoff still required", () => {
  const doc = readUtf8(docPath);

  const requiredFacts = [
    "https://jav50.com/stremio/manifest.json",
    "https://javbuzz.com/stremio/manifest.json",
    "git log -1 --format='%h %cs %s' origin/main",
    "node --test tests/extract.test.js",
    "广告收入",
    "deploy/hermes/adult_sop_schedules.json",
    "scripts/run_growth_sop.py",
    "48 小时",
  ];

  for (const fact of requiredFacts) {
    assert.ok(doc.includes(fact), `接入待办必须写明：${fact}`);
  }
});
