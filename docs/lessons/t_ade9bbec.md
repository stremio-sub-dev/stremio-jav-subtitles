# 避坑教训 · t_ade9bbec

- [2026-12-20 02:08] (Task: adult/t_ade9bbec 成人线 B2 梳理落地：DoJAV/JuJAV/JAV-West/stremio-jav-subtitles/FansInde | Resolved on Attempt #1) Node 22 及以上版本会把 `node --test <目录>` 当成模块加载而报错，设计卡里的验收命令应改写为 `node --test tests/*.test.js` 或直接用不带参数的 `node --test`。
