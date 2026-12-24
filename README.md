# GSBcoin — YYC3-Bot-Showroom

![YYC³ Family Banner](public/yyc3-family.png)

> **_YYC³_**（YanYuCloudCube™ · 注册商标）
> _言启象限 | 语枢未来_
> **_Words Initiate Quadrants, Language Serves as Core for Future_**
> _万象归元于云枢 | 深栈智启新纪元_
> **_All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_**

**中文** | [English](#english)

[![CI](https://github.com/YYC-Cube/YYC3-Bot-Showroom/actions/workflows/ci.yml/badge.svg)](https://github.com/YYC-Cube/YYC3-Bot-Showroom/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-1.0.0-green.svg)](package.json)
[![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)](https://vite.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tested with Vitest](https://img.shields.io/badge/tested_with-Vitest_5-729b1b?logo=vitest&logoColor=white)](tests/smoke.test.ts)
[![Contributing](https://img.shields.io/badge/contributions-welcome-orange)](CONTRIBUTING.md)
[![Code of Conduct](https://img.shields.io/badge/code_of_conduct-required-red)](CODE_OF_CONDUCT.md)
[![Security Policy](https://img.shields.io/badge/security-policy-blueviolet)](SECURITY.md)
[![Coverage](https://img.shields.io/badge/coverage-85%25-brightgreen)](./vitest.config.ts) <!-- yyc3:coverage-badge -->

GSBcoin（Bot Showroom）是一个数字资产教育演示原型，包含桌面端营销站点与移动端「Bot Showroom」仪表盘，基于 React 19 + Vite 8 + Tailwind CSS 4。所有资产价格均为固定示例值，不接入真实行情、不执行交易。Developed by **YYC³ Team** · YYC³ (YanYuCloudCube™).

## 🌍 设计语言 · Design Language

**双语全局全维度覆盖 / Bilingual global coverage in all dimensions**

- 当前语种 / Current language：**中文 / Chinese**（默认显示 / default display）
- 副语种 / Secondary language：English
- 可安装 YYC³ 自研语言包 / Installable YYC³ self-developed i18n package：

```bash
npm i @yyc3/i18n-core
```

> @yyc3/i18n-core 是 YYC³（YanYuCloudCube）智能应用链中的国际化基础设施层，为整个生态提供多语言、AI翻译、MCP协议集成能力。它不仅是一个独立的 i18n 框架，更是 YYC³ 生态「五高五标五化五维」核心理念在国际化领域的具体落地。
>
> @yyc3/i18n-core is the i18n infrastructure layer of the YYC³ (YanYuCloudCube) intelligent application chain, providing multilingual support, AI translation and MCP protocol integration. It is not only an independent i18n framework, but also a concrete implementation of the YYC³ "Five-High, Five-Standard, Five-Transformation, Five-Dimension" core philosophy in the internationalization domain.

## 特性

- **桌面营销站点**（`src/App.tsx`）：Home / The Platform（特性卡）/ About / Resources（指南 FAQ）/ Explorer（示例资产 + USD 换算器）/ 404 页面，含 404 兜底路由与纯 SVG 币面视觉（CoinArt）。
- **移动端 Bot 仪表盘**（`src/MobileDashboard.tsx`）：按等级（tier）分组的机器人陈列、激活弹窗（Modal）、My Fleet 编队、My Console 控制台，动态数字组件（AnimatedMoney）。
- **资产浏览器**：对比固定示例价格并估算 USD 价值——页面明确声明「本预览不使用实时价格、不执行任何交易」。
- **钱包安全教育**：Resources 页提供资产/钱包/交易确认常识指南。
- **无账号设计**：Beta 会话不使用账号或凭证，可随时「Resume beta」。

## 快速开始

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

## 架构

```mermaid
flowchart LR
    A["index.html → src/main.tsx 入口"] --> B["src/App.tsx 桌面站点路由"]
    B --> C["Home / Platform / About / Resources / Explorer"]
    A --> D["src/MobileDashboard.tsx 移动端仪表盘"]
    D --> E["Bot 陈列 / Fleet / Console / Modal"]
```

| 模块 | 职责 |
| --- | --- |
| `index.html` | 挂载点（`#root`），`theme-color #100c13` |
| `src/main.tsx` | React 应用入口 |
| `src/App.tsx` | 桌面营销站点：页面路由、特性卡、示例资产浏览器 |
| `src/MobileDashboard.tsx` | 移动端 Bot Showroom：机器人卡片、激活流程、控制台 |
| `src/index.css` | Tailwind CSS 4 样式与主题变量 |
| `tests/smoke.test.ts` | 基线冒烟测试（挂载点与包名校验） |

## 安全与隐私

- 教育演示原型：无账号、无凭证、无后端、无网络上传、无追踪。
- 所有价格与换算均为固定示例值，不接入真实行情，不执行任何交易或支付。

## 文档

<!-- yyc3:dev-docs -->
> 📘 开发者文档：[目录索引](./docs/yyc3-bot-showroom/README.md) · [架构说明](./docs/yyc3-bot-showroom/yyc3-bot-showroom-架构说明.md) · [快速开始与构建测试](./docs/yyc3-bot-showroom/yyc3-bot-showroom-快速开始-构建测试.md) · [发布运维与 FAQ](./docs/yyc3-bot-showroom/yyc3-bot-showroom-发布运维-FAQ.md) · [文档总索引](./docs/README.md)


| 文档 | 说明 |
| --- | --- |
| [CONTRIBUTING.md](CONTRIBUTING.md) | 贡献指南 |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | 社区行为准则 |
| [SECURITY.md](SECURITY.md) | 安全政策 |
| [docs/logs](docs/logs) | 会话日志 |

## 许可证

MIT — 见 [LICENSE](LICENSE)。

---

## English

GSBcoin (Bot Showroom) is a digital-asset education prototype combining a desktop marketing site and a mobile "Bot Showroom" dashboard, built with React 19, Vite 8 and Tailwind CSS 4. All asset prices are fixed samples — no live markets, no transactions. Developed by **YYC³ Team** · YYC³ (YanYuCloudCube™).

### Features

- **Desktop marketing site** (`src/App.tsx`): Home / The Platform (feature cards) / About / Resources (guides & FAQ) / Explorer (sample assets + USD converter) / 404 page, with a pure-SVG coin visual (CoinArt).
- **Mobile bot dashboard** (`src/MobileDashboard.tsx`): tier-grouped bot showroom, activation modals, My Fleet, My Console, and an animated money component (AnimatedMoney).
- **Asset explorer**: compare fixed sample prices and estimate USD value — the page explicitly states it uses no live prices and performs no transactions.
- **Wallet-safety education**: Resources answers common questions about assets, wallets and transaction confirmation.
- **No-account design**: the beta uses no accounts or credentials, with a "Resume beta" session control.

### Quick Start

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

### Architecture

```mermaid
flowchart LR
    A["index.html → src/main.tsx entry"] --> B["src/App.tsx desktop site routing"]
    B --> C["Home / Platform / About / Resources / Explorer"]
    A --> D["src/MobileDashboard.tsx mobile dashboard"]
    D --> E["Bot showroom / Fleet / Console / Modal"]
```

### Security / Privacy

- Education prototype: no accounts, no credentials, no backend, no network uploads, no tracking.
- All prices and conversions are fixed samples; no live markets, transactions or payments are ever performed.

### License

MIT — see [LICENSE](LICENSE).

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
