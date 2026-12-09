"use strict";

const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");

const scriptPath = path.join(__dirname, "..", "scripts", "jav-subtitles-overlay.user.js");
const { extractJavCode, extractJavCodeFromPath } = require(scriptPath);

test("rejects ordinary words that look like release codes", () => {
  const falsePositives = [
    "RTX-4090 review",
    "GTX-1080 Ti benchmark",
    "POST-1234",
    "VIDEO-12345",
    "ABC-123",
    "PAGE-1234",
    "ITEM-5678",
    "SSD-980 review",
    "UHD-2160 display",
    "DP-123 cable",
    "GP-100 GPU",
    "DOM-123 API",
    "RED-255 color",
    "MOM-123",
    "Gameplay 60FPS 1080",
    "Gameplay 60FPS-1080",
  ];

  for (const text of falsePositives) {
    assert.strictEqual(extractJavCode(text), "", text);
  }
});

test("rejects false positives from URL path segments", () => {
  const falsePositivePaths = [
    "/blog/post-1234",
    "/videos/video-12345/",
    "/v/abc-123",
    "/item/page-1234",
  ];

  for (const pathname of falsePositivePaths) {
    assert.strictEqual(extractJavCodeFromPath(pathname), "", pathname);
  }
});

test("still extracts real release codes from titles and filenames", () => {
  const cases = {
    "SONE-248 1080p": "SONE-248",
    "[JavHD] SONE-248-C 1080p.mp4": "SONE-248",
    "ssis_816.mkv": "SSIS-816",
    "WAAA-719-UC.mp4": "WAAA-719",
    "MIAA-123": "MIAA-123",
    "IPX-123": "IPX-123",
    "STARS-123.mp4": "STARS-123",
    "MEYD-123.mp4": "MEYD-123",
    "MIKA-123.mp4": "MIKA-123",
    "HUNT-123.mp4": "HUNT-123",
    "RCTD-123.mp4": "RCTD-123",
    "300MIUM-1024.mp4": "300MIUM-1024",
    "200GANA-2980.mp4": "200GANA-2980",
    "FC2-PPV-4123456.mp4": "FC2-PPV-4123456",
    "FC2PPV-4123456": "FC2-PPV-4123456",
    "010322-001.mp4": "010322-001",
    "010322_001.mkv": "010322-001",
  };

  for (const [text, expected] of Object.entries(cases)) {
    assert.strictEqual(extractJavCode(text), expected, text);
  }
});

test("only accepts a release code when it is an entire path segment", () => {
  const cases = {
    "/watch/SONE-248": "SONE-248",
    "/watch/sone-248/1080p": "SONE-248",
    "/videos/300MIUM-1024.mp4": "300MIUM-1024",
    "/v/010322-001": "010322-001",
    "/watch/SONE-248-1080p": "",
    "/blog/sone-248-review": "",
  };

  for (const [pathname, expected] of Object.entries(cases)) {
    assert.strictEqual(extractJavCodeFromPath(pathname), expected, pathname);
  }
});
