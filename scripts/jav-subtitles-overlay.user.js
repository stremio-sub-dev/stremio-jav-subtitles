// ==UserScript==
// @name         JAV Multi-Language AI Subtitles Overlay (JAV50 / JavBuzz)
// @namespace    https://jav50.com/
// @version      1.0.0
// @description  Auto-detects JAV release codes on any HTML5 video page and loads free AI subtitles (zh-Hans, zh-Hant, en, ja) via open lookup API.
// @author       stremio-sub-dev
// @match        *://*/*
// @grant        GM_xmlhttpRequest
// @connect      jav50.com
// @connect      javbuzz.com
// @license      MIT
// @run-at       document-idle
// ==/UserScript==

(function (root) {
  "use strict";

  var KNOWN_JAV_PREFIXES = new Set([
    "ABP", "ABW", "ADN", "AID", "AKA", "AMBI", "APAK", "APNS", "AQUA",
    "ARBB", "ARMG", "ASFB", "ATOM", "AUKG", "AVOP", "AVSA", "AWT", "BABB",
    "BBAN", "BIJN", "BLK", "BOKD", "BOMB", "BONY", "CAWD", "CEMD",
    "CHRV", "CJOD", "CJSN", "CLUB", "CMN", "COSQ", "CRS", "CWP", "DASD",
    "DASS", "DDB", "DDT", "DGC", "DLDSS", "DMOW", "DOCP", "DOKS",
    "DOL", "DOR", "DPMI", "DPN", "DQN", "DRPT", "DSD", "DSK",
    "DVAJ", "DVRT", "EBOD", "EKDV", "EMO", "ENKI", "ERB", "ESK", "ESW",
    "EYAN", "FALENO", "FCDC", "FERA", "FLNS", "FNS", "FONE", "FSDSS",
    "FSET", "FTHT", "FTV", "FWD", "GAMA", "GAPT", "GBS", "GDT",
    "GIGL", "GKI", "GMA", "GMS", "GOJU", "GONE", "GVG",
    "HAVD", "HBAD", "HBN", "HBS", "HDO", "HEY", "HFD", "HHI", "HND",
    "HODV", "HOMA", "HON", "HONB", "HOPB", "HPN", "HSD", "HSM",
    "HUNT", "HUNTA", "HUNTB", "IBW", "ICH", "IDBD", "IEP", "IESP", "IKU", "IENE",
    "IMA", "IMGN", "INDI", "IPX", "IPZZ", "IPTD", "IRO", "ISD", "ISJ",
    "ITOP", "IW", "IYO", "JAC", "JBS", "JCH", "JDB", "JFB", "JKS", "JMF",
    "JOB", "JOHS", "JOT", "JPS", "JSS", "JUC", "JUFE", "JUL", "JUNY",
    "JUX", "KAA", "KAB", "KAG", "KAM", "KANE", "KAR", "KAVR", "KAWD",
    "KBI", "KCD", "KCP", "KDK", "KEA", "KEI", "KFA", "KHF", "KIM",
    "KIR", "KIS", "KKD", "KMI", "KMP", "KNS", "KOC", "KOH", "KOM", "KPL",
    "KRB", "KSB", "KSS", "KTB", "KTK", "KTR", "KUF", "KUS", "KUSE", "LAK",
    "LAM", "LAO", "LAX", "LCD", "LEB", "LIG", "LIL", "LLS", "LMA", "LMB",
    "LMD", "LMP", "LND", "LULU", "LUNA", "MAKO", "MAM",
    "MARD", "MASA", "MBR", "MCDV", "MDE", "MDS", "MDTM", "MEA", "MEG",
    "MEK", "MES", "MEYD", "MGM", "MGT", "MIA", "MIAA", "MIDE", "MIDV", "MIG",
    "MIGD", "MIHA", "MIHD", "MIK", "MIKA", "MIKO", "MIM", "MIND", "MIRD",
    "MISM", "MIST", "MIV", "MKC", "MKEY", "MKMP", "MMB", "MMD", "MML",
    "MMT", "MNG", "MOE", "MOK",
    "MON", "MOO", "MOP", "MPA", "MPD", "MPZ", "MRSS", "MSC", "MSD",
    "MSG", "MSM", "MSS", "MST", "MTH", "MTM", "MUKD", "MUKK", "MUM",
    "MUMS", "MURA", "MVS", "MYK", "NAB", "NAC", "NAF", "NAH", "NAK", "NAM",
    "NAN", "NAO", "NAT", "NAX", "NBD", "NBE", "NCI", "NEK", "NFA",
    "NFD", "NFG", "NHD", "NIK", "NIN", "NINA", "NINE", "NIT", "NKK", "NKN",
    "NKR", "NMO", "NMQ", "NMS", "NNP", "NOD", "NOP", "NPG", "NPS", "NSA",
    "NSD", "NSFS", "NSP",
    "NTD", "NTR", "NTRH", "NUK", "NUR", "NVT", "NYH", "OBA", "OFJE", "OGL",
    "OGR", "OKSN", "OLM", "ONSD", "ORC", "OVG", "OYC", "PAA", "PAC",
    "PAK", "PBD", "PGD", "PGM", "PGR", "PHD", "PLA", "PLB", "PMD", "POK",
    "PON", "PPD", "PPT", "PRED", "PRP", "PSD", "PSS", "PTK", "PTS",
    "PYM", "RBD", "RCD", "RCT", "RCTD", "RDT", "REB", "REM", "REN", "REP",
    "RES", "RGD", "RHS", "RKI", "RMD", "RMI", "RNR", "ROK", "ROM", "RON",
    "ROOM", "RSD", "RSE", "RSP", "RTP", "RVT", "RYZ", "S2M", "SACE", "SAD",
    "SAK", "SAL", "SAN", "SAP", "SAQ", "SAR", "SBC", "SBF", "SBN", "SCD",
    "SCE", "SCJ", "SCM", "SCOP", "SCX", "SDB", "SDDE", "SDDM", "SDJS",
    "SDMF", "SDMS", "SDMT", "SDNM", "SDP", "SDS", "SDT", "SDVD", "SEI",
    "SEK", "SEN", "SEO", "SEP", "SER", "SFC", "SFM", "SGA", "SGR", "SHD",
    "SHK", "SHM", "SIB", "SID", "SIK", "SILK", "SIRO", "SJB", "SKD",
    "SKK", "SKM", "SLA", "SLB", "SLD", "SMD", "SMK", "SML", "SMM", "SMP",
    "SMS", "SNA", "SNB", "SNC", "SND", "SNIS", "SNK", "SNN", "SNP", "SNS",
    "SOD", "SONE", "SPA", "SPD", "SPZ", "SRB", "SRO", "SRS", "SSC",
    "SSIS", "SSNI", "SSR", "STA", "STAR", "STARS", "STC", "STD", "STM", "STO", "STP",
    "STR", "STS", "STV", "SUK", "SUP", "SUZ", "SVD", "SWD",
    "SWS", "SYA", "SYK", "SYS", "TAB", "TAD", "TAM", "TAO",
    "TAS", "TBB", "TBD", "TBF", "TBK", "TBL", "TBM", "TBO", "TBP", "TBS",
    "TBT", "TBW", "TCD", "TDD", "TDP", "TDT", "TEK", "TEL", "TGP",
    "THN", "THZ", "TIG", "TIK", "TIN", "TIP", "TJB", "TJK", "TKB", "TKD",
    "TKI", "TKM", "TKN", "TKP", "TKS", "TKU", "TLB", "TLD", "TMA", "TMB",
    "TMD", "TMI", "TMM", "TMN", "TMP", "TMR", "TMS", "TMT", "TNB", "TND",
    "TNP", "TNR", "TNS", "TOB", "TOD", "TOK", "TON",
    "TPD", "TPN", "TPP", "TPR", "TPS", "TRB", "TRD", "TRG", "TRK", "TRN",
    "TRP", "TRS", "TRT", "TRU", "TRY", "TSD", "TSE", "TSF", "TSG", "TSH",
    "TSK", "TSL", "TSM", "TSN", "TSP", "TSS", "TST", "TSU", "TSV", "TTB",
    "TTC", "TTD", "TTF", "TTG", "TTI", "TTK", "TTM", "TTN", "TTP", "TTR",
    "TTS", "TTW", "TUB", "TUK", "TUM", "TUR", "TWD", "TWK", "TWP", "TWS",
    "TYH", "TYM", "TYS", "UBD", "UDA", "UDD", "UDON", "UEM", "UMD",
    "UMI", "UNI", "URA", "VAG", "VAN", "VDD", "VEC", "VEO", "VGD", "VHD",
    "VIN", "VRT", "VVD", "WAA", "WAAA", "WAN", "WAT",
  ]);

  var KNOWN_DIGIT_PREFIX_SUFFIXES = new Set([
    "MIUM", "GANA", "LUXU", "ARA", "SERA", "MAAN", "PIYO", "KIRAY",
  ]);

  // Studio prefixes that double as common English words. In URL paths these
  // only count when the original text keeps them uppercase or the number is
  // zero-padded; otherwise slugs such as /room-1234 and /sep-2024 are noise.
  var AMBIGUOUS_AUTO_PREFIXES = new Set([
    "AID", "AQUA", "ATOM", "CLUB", "EMO", "FONE", "GAMA", "GONE", "HEY",
    "HUNT", "HUNTA", "HUNTB", "JAC", "JOB", "JUL", "LAX", "LIL", "LUNA",
    "MIA", "MIND", "MIST", "MOE", "MON", "MOO", "MUM", "NAB", "NAN",
    "NAT", "NIN", "NINA", "NINE", "NIT", "NOD", "NOP", "ORC", "PAC",
    "PLA", "POK", "PON", "REM", "REN", "REP", "RES", "ROK", "ROM",
    "RON", "ROOM", "SAD", "SAL", "SAN", "SAP", "SAR", "SEI", "SEK",
    "SEN", "SEO", "SEP", "SER", "SILK", "SPA", "STAR", "STARS", "STD",
    "SUP", "SYS", "TAB", "TAD", "TAM", "TAO", "TAS", "TEK", "TEL",
    "TIG", "TIK", "TIN", "TIP", "TOB", "TOD", "TOK", "TON", "TRU",
    "TRY", "TUB", "TUK", "TUM", "TUR", "UNI", "VAN", "VIN", "WAN", "WAT",
    "BOMB", "BONY", "ICH", "IEP", "IKU", "IMA", "INDI", "IRO", "ISD",
    "KAB", "KAM", "KAR", "KEA", "KEI", "KIM", "KIR", "KOH", "KOM", "KUS",
    "LAM", "LAO", "LCD", "LEB", "LIG", "LULU", "MAKO", "MAM", "MASA",
    "MEA", "MEG", "MEK", "MES", "MGM", "MIG", "MIK", "MIM", "MOP", "MPA",
    "MSG", "MST", "MTH", "MUMS", "MURA", "NAC", "NAF", "NAH", "NAM",
    "NAO", "NEK", "NIK", "NPG", "NPS", "NSA", "NTD", "NTR", "NUR", "OBA",
    "OGL", "PAK", "PGM", "PHD", "PPT", "PRED", "PSD", "PTS", "RCD", "RCT",
    "RHS", "RKI", "RMI", "RNR", "RSP", "RTP", "SAK", "SBC", "SCD", "SCE",
    "SCM", "SDP", "SDS", "SFC", "SIB", "SID", "SIRO", "SLA", "SMD", "SMP",
    "SMS", "SNA", "SNB", "SNP", "SNS", "SOD", "SPD", "SRS", "SSC", "SSR",
    "STP", "STS", "STV", "TBD", "TBS", "TDP", "THZ", "TLD", "TMD", "TMI",
    "TMP", "TMS", "TMT", "TPP", "TPS", "TRP", "TRT", "TSE", "TSH", "TSP",
    "TSV", "TTC", "TTF", "TTS", "TTP", "TWD", "UDON", "UMD", "UMI", "URA",
    "VAG", "VHD", "VRT",
  ]);

  /**
   * Extracts a canonical JAV release code from page title, URL, or user input.
   */
  function buildStandardCode(prefix, digits) {
    return KNOWN_JAV_PREFIXES.has(prefix) ? prefix + "-" + digits : "";
  }

  function buildDigitPrefixCode(token, digits) {
    var suffix = token.replace(/^\d+/, "");
    return KNOWN_DIGIT_PREFIX_SUFFIXES.has(suffix) ? token + "-" + digits : "";
  }

  function isConfidentPathPrefix(prefix, digits, originalPrefix) {
    if (!AMBIGUOUS_AUTO_PREFIXES.has(prefix)) return true;
    if (originalPrefix === originalPrefix.toUpperCase()) return true;
    return /^0\d{2,5}$/.test(digits);
  }

  function extractExactCode(rawText, mode) {
    var text = String(rawText || "").trim();
    if (!text) return "";

    var separators = mode === "manual" ? "[-_ ]" : "[-_]";
    var fc2 = text.match(/^FC2[-_ ]?PPV[-_ ]?(\d{5,8})$/i);
    if (fc2) {
      return "FC2-PPV-" + fc2[1];
    }

    var standard = text.match(new RegExp("^([A-Za-z]{2,6})" + separators + "(\\d{3,5})$"));
    if (standard) {
      var standardPrefix = standard[1].toUpperCase();
      var confident = mode === "manual" || isConfidentPathPrefix(standardPrefix, standard[2], standard[1]);
      if (confident) {
        var standardCode = buildStandardCode(standardPrefix, standard[2]);
        if (standardCode) return standardCode;
      }
    }

    var digitPrefix = text.match(new RegExp("^(\\d{2,3}[A-Za-z]{2,5})" + separators + "(\\d{3,5})$"));
    if (digitPrefix) {
      var digitPrefixCode = buildDigitPrefixCode(digitPrefix[1].toUpperCase(), digitPrefix[2]);
      if (digitPrefixCode) return digitPrefixCode;
    }

    var uncensored = text.match(new RegExp("^(\\d{6})" + separators + "(\\d{3})$"));
    if (uncensored) {
      return uncensored[1] + "-" + uncensored[2];
    }

    return "";
  }

  function extractAutoCode(rawText) {
    var text = String(rawText || "");
    if (!text) return "";

    var fc2Match = text.match(/FC2[-_ ]?PPV[-_ ]?(\d{5,8})/i);
    if (fc2Match) {
      return "FC2-PPV-" + fc2Match[1];
    }

    var upperText = text.toUpperCase();

    var digitPrefixMatch = upperText.match(/(?:^|[^A-Z0-9])(\d{2,3}[A-Z]{2,5})[-_](\d{3,5})(?=$|[^A-Z0-9])/);
    if (digitPrefixMatch) {
      var digitCode = buildDigitPrefixCode(digitPrefixMatch[1], digitPrefixMatch[2]);
      if (digitCode) return digitCode;
    }

    var stdRegex = /(?:^|[^A-Za-z0-9])([A-Z]{2,6})[-_](\d{3,5})(?=$|[^A-Za-z0-9])/g;
    var match;
    while ((match = stdRegex.exec(text)) !== null) {
      var code = buildStandardCode(match[1], match[2]);
      if (code) return code;
    }

    var uncensoredMatch = text.match(/(?:^|[^0-9])(\d{6})[-_](\d{3})(?=$|[^0-9])/);
    if (uncensoredMatch) {
      return uncensoredMatch[1] + "-" + uncensoredMatch[2];
    }

    return "";
  }

  function extractJavCode(rawText, options) {
    var opts = options || {};
    if (opts.manual) return extractExactCode(rawText, "manual");
    if (opts.exact) return extractExactCode(rawText, "path");
    return extractAutoCode(rawText);
  }

  function extractJavCodeFromPath(pathname) {
    var pathText = String(pathname || "");
    try {
      pathText = decodeURIComponent(pathText);
    } catch (e) {}
    var segments = pathText.split("/");
    for (var i = 0; i < segments.length; i++) {
      var segment = segments[i].trim();
      if (!segment) continue;
      var candidate = segment.replace(/\.(?:mp4|m4v|mkv|avi|wmv|flv|mov|webm|m3u8|ts|srt|vtt|html?|php)$/i, "");
      var code = extractJavCode(candidate, { exact: true });
      if (code) return code;
    }
    return "";
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = {
      extractJavCode: extractJavCode,
      extractJavCodeFromPath: extractJavCodeFromPath,
    };
  }
  if (typeof globalThis !== "undefined") {
    globalThis.__JAV_SUB_UTILS__ = {
      extractJavCode: extractJavCode,
      extractJavCodeFromPath: extractJavCodeFromPath,
    };
  }
  if (typeof window === "undefined" || typeof document === "undefined") {
    return;
  }

  var host = (window.location.hostname || "").toLowerCase();
  if (/(^|\.)(jav50|javbuzz|jujav|dojav)\.com$/.test(host)) {
    return;
  }

  var TRACK_ATTR = "data-jav50-sub-track";
  var PANEL_ID = "jav50-sub-overlay-panel";
  var LANG_ORDER = ["zh-Hans", "zh-Hant", "en", "ja"];
  var LANG_LABELS = {
    "zh-Hans": "简中",
    "zh-Hant": "繁中",
    en: "EN",
    ja: "日本語",
  };
  var currentBlobUrl = "";
  var currentSubtitles = [];
  var currentCode = "";
  var activeLang = "off";

  function requestText(url) {
    return new Promise(function (resolve, reject) {
      if (typeof GM_xmlhttpRequest === "function") {
        GM_xmlhttpRequest({
          method: "GET",
          url: url,
          timeout: 8000,
          onload: function (res) {
            if (res.status >= 200 && res.status < 300 && res.responseText) {
              resolve(res.responseText);
            } else {
              reject(new Error("HTTP " + res.status));
            }
          },
          onerror: function () {
            reject(new Error("GM_xmlhttpRequest network error"));
          },
          ontimeout: function () {
            reject(new Error("GM_xmlhttpRequest timeout"));
          },
        });
        return;
      }
      fetch(url, { mode: "cors" })
        .then(function (r) {
          if (!r.ok) throw new Error("HTTP " + r.status);
          return r.text();
        })
        .then(resolve)
        .catch(reject);
    });
  }

  function lookupSubtitles(code) {
    var q = encodeURIComponent(code + ".mp4");
    var endpoints = [
      "https://jav50.com/stremio/lookup?q=" + q,
      "https://javbuzz.com/stremio/lookup?q=" + q,
    ];
    return requestText(endpoints[0])
      .catch(function () {
        return requestText(endpoints[1]);
      })
      .then(function (txt) {
        return JSON.parse(txt);
      });
  }

  function findTargetVideo() {
    var videos = Array.prototype.slice.call(document.querySelectorAll("video"));
    if (!videos.length) return null;
    videos.sort(function (a, b) {
      var ra = a.getBoundingClientRect();
      var rb = b.getBoundingClientRect();
      return rb.width * rb.height - ra.width * ra.height;
    });
    return videos[0];
  }

  function clearAttachedTracks(video) {
    if (!video) return;
    var old = video.querySelectorAll("track[" + TRACK_ATTR + "='1']");
    for (var i = 0; i < old.length; i++) {
      old[i].remove();
    }
    if (video.textTracks) {
      for (var j = 0; j < video.textTracks.length; j++) {
        if (video.textTracks[j].label && video.textTracks[j].label.indexOf("[AI]") !== -1) {
          video.textTracks[j].mode = "disabled";
        }
      }
    }
    if (currentBlobUrl) {
      try {
        URL.revokeObjectURL(currentBlobUrl);
      } catch (e) {}
      currentBlobUrl = "";
    }
  }

  function attachSubtitleTrack(sub) {
    var video = findTargetVideo();
    if (!video) return Promise.reject(new Error("No <video> element found"));
    clearAttachedTracks(video);
    if (!sub) {
      activeLang = "off";
      return Promise.resolve();
    }
    return requestText(sub.vttUrl).then(function (vttText) {
      var blob = new Blob([vttText], { type: "text/vtt;charset=utf-8" });
      currentBlobUrl = URL.createObjectURL(blob);
      var track = document.createElement("track");
      track.setAttribute(TRACK_ATTR, "1");
      track.kind = "subtitles";
      track.label = "[AI] " + (LANG_LABELS[sub.lang] || sub.lang);
      track.srclang = sub.lang;
      track.src = currentBlobUrl;
      track.default = true;
      video.appendChild(track);
      track.track.mode = "showing";
      activeLang = sub.lang;
    });
  }

  function createEl(tag, styles, text) {
    var el = document.createElement(tag);
    if (styles) el.style.cssText = styles;
    if (typeof text === "string") el.textContent = text;
    return el;
  }

  function renderPanel(statusMsg) {
    var existing = document.getElementById(PANEL_ID);
    if (existing) existing.remove();

    var panel = createEl(
      "div",
      "position:fixed;right:14px;bottom:14px;z-index:2147483647;background:rgba(14,14,18,0.94);color:#f2f0ea;border:1px solid rgba(214,179,106,0.45);border-radius:10px;padding:10px 12px;font-family:system-ui,-apple-system,sans-serif;font-size:12px;box-shadow:0 10px 28px rgba(0,0,0,0.55);max-width:300px;backdrop-filter:blur(8px);"
    );
    panel.id = PANEL_ID;

    var header = createEl("div", "display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;");
    var title = createEl("span", "font-weight:700;color:#e2c481;font-size:12px;", "AI 字幕 · " + (currentCode || "未识别"));
    var closeBtn = createEl("button", "background:none;border:none;color:#9898a0;cursor:pointer;font-size:14px;padding:0 4px;", "×");
    closeBtn.onclick = function () {
      panel.remove();
    };
    header.appendChild(title);
    header.appendChild(closeBtn);
    panel.appendChild(header);

    var row = createEl("div", "display:flex;gap:4px;margin-bottom:6px;");
    var input = document.createElement("input");
    input.type = "text";
    input.value = currentCode;
    input.placeholder = "输入番号 如 SONE-248";
    input.style.cssText = "flex:1;min-width:0;background:#1a1a22;color:#f2f0ea;border:1px solid rgba(255,255,255,0.14);border-radius:6px;padding:4px 7px;font-size:11.5px;";
    var goBtn = createEl("button", "background:#d6b36a;color:#0b0b0d;border:none;border-radius:6px;padding:4px 8px;font-weight:700;cursor:pointer;font-size:11.5px;", "加载");
    goBtn.onclick = function () {
      var nextCode = extractJavCode(input.value, { manual: true }) || input.value.trim().toUpperCase();
      if (nextCode) loadForCode(nextCode);
    };
    row.appendChild(input);
    row.appendChild(goBtn);
    panel.appendChild(row);

    if (currentSubtitles.length) {
      var btnBar = createEl("div", "display:flex;flex-wrap:wrap;gap:4px;margin-bottom:6px;");
      currentSubtitles.forEach(function (sub) {
        var isAct = activeLang === sub.lang;
        var b = createEl(
          "button",
          "border-radius:5px;padding:3px 7px;font-size:11px;cursor:pointer;border:1px solid " +
            (isAct ? "#d6b36a" : "rgba(255,255,255,0.16)") +
            ";background:" +
            (isAct ? "#d6b36a" : "#1c1c24") +
            ";color:" +
            (isAct ? "#0b0b0d" : "#f2f0ea") +
            ";font-weight:" +
            (isAct ? "700" : "500") +
            ";",
          LANG_LABELS[sub.lang] || sub.lang
        );
        b.onclick = function () {
          attachSubtitleTrack(sub).then(function () {
            renderPanel("已挂载 " + (LANG_LABELS[sub.lang] || sub.lang));
          }).catch(function (err) {
            renderPanel("挂载失败: " + err.message);
          });
        };
        btnBar.appendChild(b);
      });
      var offBtn = createEl(
        "button",
        "border-radius:5px;padding:3px 7px;font-size:11px;cursor:pointer;border:1px solid rgba(255,255,255,0.16);background:#1c1c24;color:#9898a0;",
        "关闭"
      );
      offBtn.onclick = function () {
        attachSubtitleTrack(null).then(function () {
          renderPanel("字幕已关闭");
        });
      };
      btnBar.appendChild(offBtn);
      panel.appendChild(btnBar);
    }

    if (statusMsg) {
      panel.appendChild(createEl("div", "font-size:11px;color:#9898a0;margin-bottom:6px;", statusMsg));
    }

    var footer = createEl("div", "display:flex;align-items:center;justify-content:space-between;gap:6px;padding-top:5px;border-top:1px solid rgba(255,255,255,0.08);font-size:10.5px;color:#8c8c96;");
    var credit = document.createElement("a");
    credit.href = currentCode ? "https://jav50.com/zh-Hans/work/" + encodeURIComponent(currentCode) : "https://jav50.com/zh-Hans/addon";
    credit.target = "_blank";
    credit.rel = "noopener noreferrer";
    credit.style.cssText = "color:#d6b36a;text-decoration:none;font-weight:600;";
    credit.textContent = currentCode ? "JAV50 · " + currentCode : "JAV50 字幕库";

    var enLink = document.createElement("a");
    enLink.href = currentCode ? "https://javbuzz.com/en/work/" + encodeURIComponent(currentCode) : "https://javbuzz.com/en/addon";
    enLink.target = "_blank";
    enLink.rel = "noopener noreferrer";
    enLink.style.cssText = "color:#9898a0;text-decoration:none;";
    enLink.textContent = "JavBuzz EN";

    footer.appendChild(credit);
    footer.appendChild(enLink);
    panel.appendChild(footer);
    document.body.appendChild(panel);
  }

  function loadForCode(code) {
    currentCode = code;
    currentSubtitles = [];
    renderPanel("正在检索字幕...");
    lookupSubtitles(code)
      .then(function (data) {
        var subs = (data && Array.isArray(data.subtitles)) ? data.subtitles : [];
        if (!subs.length) {
          renderPanel("暂未收录该番号字幕，可点击下方访问详情");
          return;
        }
        subs.sort(function (a, b) {
          var ia = LANG_ORDER.indexOf(a.lang);
          var ib = LANG_ORDER.indexOf(b.lang);
          return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
        });
        currentSubtitles = subs;
        return attachSubtitleTrack(subs[0]).then(function () {
          renderPanel("已自动加载 " + (LANG_LABELS[subs[0].lang] || subs[0].lang));
        });
      })
      .catch(function () {
        renderPanel("字幕查询失败或该站尚未适配");
      });
  }

  function init() {
    if (!findTargetVideo()) return;
    var h1 = document.querySelector("h1");
    var detected =
      extractJavCode(document.title) ||
      extractJavCode(h1 ? h1.textContent : "") ||
      extractJavCodeFromPath(window.location.pathname);
    if (!detected) return;
    currentCode = detected;
    currentSubtitles = [];
    renderPanel("检测到番号 " + detected + "，点击「加载」查询字幕");
  }

  setTimeout(init, 1500);
})(typeof window !== "undefined" ? window : globalThis);
