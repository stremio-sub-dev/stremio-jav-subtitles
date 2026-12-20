# 避坑教训 · t_aaea42fc

- [2026-12-20 22:14] (Task: opc/t_aaea42fc [对抗复审修复] stremio-jav-subtitles：宣称日报和周报的采集与发送已归 JAV50 统一负责，但实际没有任何 | Resolved on Attempt #1) 设计卡要求"测试全部通过"时，如果某条测试依赖本机状态（例如读 ~/.hermes/cron/jobs.json），失败了要拿"分支在被测目录下与 origin/main 零差异"作为证据证明是既有问题，不能直接当成回归或忽略。 🧬 [Harness² Evolution] 已将新避坑规则写入: /home/richard/.hermes/kanban/boards/opc/workspaces/t_bbfa6168/AGENTS.md 🧬
