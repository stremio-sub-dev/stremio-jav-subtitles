# Stremio & MPV AI Subtitles Addon for Japanese Cinema (JAV) | 日语影视 / 番号多语 AI 字幕插件

Free, lightweight, **subtitle-only** addon and player script covering **65,000+ release codes** and **260,000+ AI-generated subtitle tracks** across **English (`en`)**, **Simplified Chinese (`zh-Hans`)**, **Traditional Chinese (`zh-Hant`)**, and **Japanese (`ja`)**.

免费、轻量的**纯字幕插件与本地播放器脚本**，覆盖 **65,000+ 作品番号** 与 **260,000+ 条多语 AI 字幕轨**（简体中文 / 繁體中文 / English / 日本語），无需 IMDB ID，直接按本地文件名或番号自动匹配。

> **Compliance & Scope / 合规声明**：This repository contains **zero video streams or copyrighted media files**. It only indexes subtitle metadata (`behaviorHints.adult: true`) and open `.SRT` / `.VTT` subtitle lookup by release code or filename. 本仓库仅提供纯字幕索引工具与开放接口，不托管、不分发任何视频文件或片源。

---

## 1-Click Stremio Install / 一键安装 Stremio 插件

1. Open the interactive web installer & live filename tester（在线测试与一键装机页）:
   - **English Edition (Recommended):** https://javbuzz.com/en/addon
   - **Multilingual / 中文入口:** https://jav50.com/en/addon
2. Or paste the **Manifest URL** directly into Stremio (**Addons → Community / Addon URL**) / 或直接将 Manifest 地址粘贴进 Stremio：
   - `https://javbuzz.com/stremio/manifest.json`
   - `https://jav50.com/stremio/manifest.json`
   - Deep-link: `stremio://javbuzz.com/stremio/manifest.json`

---

## Supported Filename Patterns / 支持的文件名格式

Automatically extracts release codes from common torrent / cloud / local filenames without needing an IMDB ID:

- Standard studio codes: `[JavHD] SONE-248-C 1080p.mp4`, `ssis_816.mkv`, `WAAA-719-UC.mp4`
- Uncensored / numeric IDs: `010322-001.mp4`, `010322_001.mkv`, `FC2-PPV-4123456.mp4`
- Amateur / MGStage prefixes: `300MIUM-1024.mp4`, `200GANA-2980.mp4`, `SIRO-5120.mp4`

---

## Open JSON Lookup API (For MPV / Kodi / Infuse / Scripts)

```bash
curl -s "https://javbuzz.com/stremio/lookup?q=WAAA-719.mp4"
```

Example response:

```json
{
  "ok": true,
  "query": "WAAA-719.mp4",
  "code": "WAAA-719",
  "slug": "waaa-719",
  "subtitles": [
    {
      "lang": "en",
      "iso": "eng",
      "label": "English (AI)",
      "srtUrl": "https://javbuzz.com/subtitles/waaa-719-en.srt",
      "vttUrl": "https://javbuzz.com/subtitles/waaa-719-en.vtt"
    }
  ]
}
```

---

## MPV Player Auto-Loader (`Alt+j`) / MPV 播放器一键加载字幕

Copy [`scripts/mpv_jav_sub.lua`](./scripts/mpv_jav_sub.lua) into your mpv scripts directory（将脚本放入 mpv 插件目录）:

- **Linux / macOS:** `~/.config/mpv/scripts/mpv_jav_sub.lua`
- **Windows:** `%APPDATA%\mpv\scripts\mpv_jav_sub.lua`

While watching any local or streamed video in **mpv**, press **`Alt+j`** to extract the filename/code, fetch matching AI subtitles from `/stremio/lookup`, and attach them immediately (`en` → `zh-Hans` → `zh-Hant` → `ja`, configurable at the top of the script).

---

## Browser Userscript (Any HTML5 Video Player) / 全网通用浏览器字幕外挂

Auto-detects JAV release codes (`SONE-248`, `300MIUM-1024`, `FC2-PPV-*`, `010322-001`, etc.) on any HTML5 `<video>` page, queries the open JSON API, and injects `.vtt` tracks (`zh-Hans`, `zh-Hant`, `en`, `ja`) directly via Blob `<track>`:

To avoid mistaking ordinary page titles or URL paths for release codes, automatic detection only accepts known studio prefixes written in uppercase, and only accepts whole path segments. Word-like prefixes in paths also require uppercase or zero-padded numbers. When a code is detected, the panel first asks for confirmation; subtitle lookups only start after you click `加载`. Manual input still accepts case-insensitive and space-separated release codes.

- **1-Click Install (Tampermonkey / Violentmonkey):**
  [`https://raw.githubusercontent.com/stremio-sub-dev/stremio-jav-subtitles/main/scripts/jav-subtitles-overlay.user.js`](https://raw.githubusercontent.com/stremio-sub-dev/stremio-jav-subtitles/main/scripts/jav-subtitles-overlay.user.js)
- **Web Installer:** https://jav50.com/en/addon · https://javbuzz.com/en/addon
- **Local Script:** [`scripts/jav-subtitles-overlay.user.js`](./scripts/jav-subtitles-overlay.user.js)

---

## Companion Tools & Archives / 相关合规索引工具

- **Subtitle Web Archive (No Streams / 纯字幕库):** https://dojav.com/en
- **Release Code & Actress Encyclopedia / 番号与女优百科:** https://jujav.com/en
- **License:** [MIT](./LICENSE)

---

## 维护与回报 / Maintenance & Reporting

本仓按 B2 判定（opc/t_25538662）不重启、不归档，计划纳入 JAV50 四站管线（jav50.com / javbuzz.com / dojav.com / jujav.com）的日报与维护周期。

**当前状态：尚未接入 JAV50。** JAV50 的每日/每周调度和采集脚本（`deploy/hermes/adult_sop_schedules.json`、`scripts/run_growth_sop.py`）里还没有本仓条目，日报/周报目前不会自动采集本仓状态，48 小时回报断档仍未消除。

- **接入后待采集字段**：站点状态取 `https://jav50.com/stremio/manifest.json` 和 `https://javbuzz.com/stremio/manifest.json` 的 HTTP 状态；最近提交取 `git log -1 --format='%h %cs %s' origin/main`；本仓测试运行 `node --test tests/extract.test.js`；广告收入写无，由 JAV50 统一核算。
- **接入后维护周期**：每周检查一次两个 manifest 入口能否打开，并运行 `node --test tests/extract.test.js` 确认现有识别测试全部通过；接入完成前需按说明文档人工检查。
- **详细说明与待办**：[docs/2026-12-20-JAV50管线接入待办与维护周期.md](./docs/2026-12-20-JAV50管线接入待办与维护周期.md)
