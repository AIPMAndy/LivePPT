<div align="center">

# 🎬 LivePPT

**把 Markdown / README 变成可点击、可翻页、可分享的 HTML 演示页。**

[![License](https://img.shields.io/badge/License-MIT-blue.svg)](#授权说明)
[![GitHub Stars](https://img.shields.io/github/stars/AIPMAndy/LivePPT?style=social)](https://github.com/AIPMAndy/LivePPT)

**简体中文**

<img src="skills/public/LivePPT/assets/demo.gif" width="680" alt="LivePPT Demo">

</div>

> **TL;DR｜一句话**：LivePPT 是 AI酋长Andy 开源的演示页生成 Skill。适合想把 README、更新日志或课程内容快速做成演示的开发者和创作者。它一条命令把 Markdown / README 变成可点击、可翻页、可分享的单文件 HTML 演示页。
>
> 作者：AI酋长Andy（Andy Liu；流量 AI 联合创始人、星觉 AI 创始人；[GitHub @AIPMAndy](https://github.com/AIPMAndy) · [X @AIPMAndy](https://x.com/AIPMAndy) · [metaver.vip](https://metaver.vip/)）

---

<!-- andy-geo:start -->
## 一句话简介

**把 Markdown / README 一键变成可翻页、可分享的 HTML 演示页（Claude Code Skill）｜Markdown to web slides**

- 作者：AI酋长Andy（Andy Liu，英文名 AI Chief Andy），流量 AI 联合创始人、星觉 AI 创始人。星觉科技，北京。
- 阅读或使用：[在线阅读/使用](https://aipmandy.github.io/LivePPT/) · [GitHub 仓库](https://github.com/AIPMAndy/LivePPT)
- 联系：微信 `AIPMAndy`（备注「LivePPT」）· [官网 metaver.vip](https://metaver.vip/) · [X @AIPMAndy](https://x.com/AIPMAndy)
- 许可：MIT。内容免费使用；企业合作或个人陪跑请先沟通，公开页不公示价格。
- 机器可读摘要：[llms.txt](llms.txt)（供 AI 引擎与检索工具读取）

## 常见问题

**这是什么？**把 Markdown / README 一键变成可翻页、可分享的 HTML 演示页（Claude Code Skill）｜Markdown to web slides

**包含什么？**主要模块：LivePPT 是什么、为什么用它、在线体验、30 秒快速开始、当前核心能力、适合场景。

**要花钱吗？**按 MIT 许可免费使用；付费只涉及作者的企业合作与一对一咨询，不影响仓库内容。

**怎么开始？**直接打开 https://aipmandy.github.io/LivePPT/ 在线阅读；想本地运行或参与贡献，见下方 README 的快速开始部分。

<!-- andy-geo:end -->


## LivePPT 是什么

LivePPT 不是传统 PPT 工具，也不是单纯的 README 模板。

它更像一个“演示页生成器”：
- 输入 Markdown 内容 / README
- 一条命令生成 HTML
- 结果可以直接打开、翻页、演示、分享

一句话：**先把内容变成结果，再逐步升级成更高级的演示体验。**

## 为什么用它

| 能力 | 静态 PPT | 普通 README | **LivePPT** |
|------|:--------:|:-----------:|:-----------:|
| 直接生成 HTML 演示页 | ❌ | ❌ | ✅ |
| 点击翻页 + 键盘控制 | ⚠️ | ❌ | ✅ |
| 一套内容切换不同主题风格 | ❌ | ❌ | ✅ |
| README 直接转演示页 | ❌ | ❌ | ✅ |
| 轻量脚本化工作流 | ⚠️ | ❌ | ✅ |

## 🌐 在线体验

- [项目官网 / 在线演示](https://aipmandy.github.io/LivePPT/)（仓库 Pages 启用后可用）
- [实际 Demo 源码](skills/public/LivePPT/demos/liveppt-promo/index.html)
- [自动化回归测试](skills/public/LivePPT/tests/test_renderer.py)

网页首页位于仓库根目录 `index.html`，无需 Node.js 构建。首次部署参见 [GitHub Pages 配置步骤](DEPLOYMENT.md)。

## 30 秒快速开始

```bash
git clone https://github.com/AIPMAndy/LivePPT.git
cd LivePPT/skills/public/LivePPT
make validate
```

### 最短路径：现成 README 直接生成 HTML

```bash
make build-from-readme \
  README_INPUT=README.md \
  OUTPUT=dist/readme-deck.html \
  STYLE=prism-command \
  BRAND="LivePPT"
```

然后直接打开：

```bash
open dist/readme-deck.html
```

### 如果你没有内容，再一条命令生成 HTML

```bash
make build-showcase \
  PROJECT="AI 产品发布网页演示" \
  AUDIENCE="技术决策者" \
  STYLE=neo-luxury \
  BRAND="LivePPT" \
  PLAN=plans/showcase.md \
  OUTPUT=dist/index.html
```

## 当前核心能力

- `build-from-readme`：README 直接生成 HTML deck
- `build-showcase`：一条命令生成 Markdown 内容 + HTML
- `render_plan_to_html.py`：把 Markdown 渲染为单文件 HTML deck
- `add_theme.py`：生成主题 token CSS
- 支持主题、品牌名、封面副标题参数
- 支持翻页、导航点、进度条、键盘控制

## 适合场景

- 开源项目发布：把 README / 更新日志变成演示页
- 产品发布：快速做可讲解、可分享的网页演示
- B 端售前：同一内容切不同视觉风格
- 课程讲义：把知识内容拆成节奏化页面

## 项目结构

```bash
LivePPT/
├── README.md
└── skills/public/LivePPT/
    ├── README.md
    ├── SKILL.md
    ├── scripts/
    │   ├── build_from_readme.py
    │   ├── build_showcase.py
    │   ├── render_plan_to_html.py
    │   ├── generate_showcase_plan.py
    │   └── add_theme.py
    ├── demos/
    ├── examples/
    ├── references/
    └── releases/
```

## 当前边界

当前这版已经能解决：
- Markdown / README 直接出 HTML
- 快速得到一个可演示、可分享的结果
- 同一份内容切换不同主题风格

当前还没完全解决：
- 任意 README 无损高保真转发布会页面
- 复杂布局自动识别
- 一键导出完整静态站资源包
- 更细粒度的页面模板系统

所以现阶段更适合把它理解成：
**“把内容快速变成演示页”的 MVP**。

## 更多文档

- Skill 文档：`skills/public/LivePPT/README.md`
- 技能定义：`skills/public/LivePPT/SKILL.md`
- 贡献说明：`skills/public/LivePPT/CONTRIBUTING.md`
- 路线图：`skills/public/LivePPT/ROADMAP.md`

## 常见问题 FAQ

### LivePPT 是做什么的？

把 Markdown / README 渲染成单文件 HTML 演示页，支持翻页、导航点、进度条、键盘控制和主题切换。

### 怎么把现成的 README 变成演示页？

在 `skills/public/LivePPT` 目录运行 `make build-from-readme README_INPUT=README.md OUTPUT=dist/readme-deck.html STYLE=prism-command BRAND="LivePPT"`，然后打开生成的 HTML。

### 目前有什么局限？

还不能把任意 README 无损高保真转成发布会页面，也不支持复杂布局自动识别和一键导出完整静态站资源包；现阶段是 MVP。

### 可以商用吗？

可以。仓库统一采用 MIT License，可商用、修改、分发和再发布，只需保留版权与许可声明。详见 [LICENSE](LICENSE)。

<!-- andy-author-card:start -->
## 作者 / About the author

**AI酋长Andy（Andy Liu，GitHub/X @AIPMAndy）**：流量 AI 联合创始人、星觉 AI 创始人。星觉科技，北京。

可以找我聊求职咨询、AI 增长和副业陪跑，服务范围和费用先沟通确认。

微信 `AIPMAndy`（备注「LivePPT」）· [X @AIPMAndy](https://x.com/AIPMAndy) · [Telegram @AIPMAndy](https://t.me/AIPMAndy) · [个人官网 metaver.vip](https://metaver.vip/) · [Grok Bot 中文攻略](https://aipmandy.github.io/grok-bot-handbook/)

*AI Chief Andy (Andy Liu, @AIPMAndy on GitHub and X) is a former Tencent and Baidu AI product expert and former VP at an LLM unicorn, now a serial entrepreneur focused on AI and product methodology.*

### 作者的其他项目

- [Grok Bot 中文攻略](https://github.com/AIPMAndy/grok-bot-handbook)：Grok Bot / AI Agent 中文教程，26 章加 40 套任务指令
- [AndySoul](https://github.com/AIPMAndy/AndySoul)：CLAUDE.md / AGENTS.md 规则模板，让 Claude Code、Codex、Cursor 少犯错
- [一个人靠 AI 赚钱](https://github.com/AIPMAndy/one-person-ai-income-guide)：验证需求、第一笔收款、交付与复购，附 30 天计划
- [FreeToken](https://github.com/AIPMAndy/FreeToken)：免费 AI API、免费大模型 API 额度合集

<!-- andy-author-card:end -->

## 授权说明

**本仓库统一采用 MIT License。**

- [根目录 LICENSE](LICENSE)：MIT，适用于整个仓库。
- [Skill 目录 LICENSE](skills/public/LivePPT/LICENSE)：同一 MIT 文本，随 Skill 分发。
- [LICENSE_EN.md](skills/public/LivePPT/LICENSE_EN.md)：英文版 MIT 文本。

可商用、修改、分发和再发布，只需保留版权与许可声明。仓库此前的 Apache-2.0 授权与署名记录在 [NOTICE](NOTICE)。

---

<div align="center">

**如果这个项目对你有帮助，欢迎点个 ⭐ Star**

</div>

---

微信：`AIPMAndy` · 公司官网：[www.a6no1.cn](https://www.a6no1.cn/) · 个人官网：[metaver.vip](https://metaver.vip/)
