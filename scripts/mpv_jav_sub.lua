-- mpv_jav_sub.lua
-- Press Alt+j in mpv to auto-fetch English/Chinese/Japanese AI subtitles by filename.
-- License: MIT

local mp = require("mp")
local utils = require("mp.utils")

local OPTIONS = {
    endpoint = "https://javbuzz.com/stremio/lookup",
    -- Ordered language priority when multiple subtitle tracks are returned
    lang_priority = { "en", "zh-Hans", "zh-Hant", "ja" },
    timeout_sec = 10,
}

local function url_encode(str)
    if not str then
        return ""
    end
    str = str:gsub("\n", "\r\n")
    str = str:gsub("([^%w %-%_%.%~])", function(c)
        return string.format("%%%02X", string.byte(c))
    end)
    return str:gsub(" ", "+")
end

local function pick_subtitle(subtitles)
    if type(subtitles) ~= "table" or #subtitles == 0 then
        return nil
    end
    for _, pref in ipairs(OPTIONS.lang_priority) do
        for _, item in ipairs(subtitles) do
            if item.lang == pref and (item.srtUrl or item.vttUrl) then
                return item
            end
        end
    end
    return subtitles[1]
end

local function fetch_jav_subtitle()
    local filename = mp.get_property("filename") or mp.get_property("media-title")
    if not filename or filename == "" then
        mp.osd_message("JAV Sub: no active filename", 2.5)
        return
    end

    mp.osd_message("JAV Sub: looking up " .. filename .. " ...", 2)
    local url = OPTIONS.endpoint .. "?q=" .. url_encode(filename)
    local res = mp.command_native({
        name = "subprocess",
        playback_only = false,
        capture_stdout = true,
        capture_stderr = true,
        args = {
            "curl",
            "-fsSL",
            "--max-time",
            tostring(OPTIONS.timeout_sec),
            url,
        },
    })

    if not res or res.status ~= 0 or not res.stdout or res.stdout == "" then
        mp.osd_message("JAV Sub: lookup failed (check network / curl)", 3)
        return
    end

    local data = utils.parse_json(res.stdout)
    if not data or not data.ok or type(data.subtitles) ~= "table" or #data.subtitles == 0 then
        mp.osd_message("JAV Sub: no subtitles found for " .. filename, 3)
        return
    end

    local chosen = pick_subtitle(data.subtitles)
    local sub_url = chosen and (chosen.srtUrl or chosen.vttUrl)
    if not sub_url then
        mp.osd_message("JAV Sub: no usable subtitle URL", 3)
        return
    end

    mp.commandv("sub-add", sub_url, "select", chosen.label or chosen.lang or "AI Sub")
    mp.osd_message(string.format("JAV Sub: loaded %s [%s]", data.code or filename, chosen.lang or "sub"), 3)
end

mp.add_key_binding("Alt+j", "fetch-jav-subtitle", fetch_jav_subtitle)
