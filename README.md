# 智象海外云 · 海外征信数据服务平台

> 中诚信征信 · 海外征信数据服务平台前端演示（Demo）

在线预览：**https://estate77.github.io/ccx-overseas-credit/**

## 项目简介

智象海外云是一个面向跨境贸易场景的海外征信数据服务平台，围绕「数据接入 → 画像与报告 → 交易准入与监控 → 信用评估 → 运营后台」构建一站式业务闭环。平台整合海外企业与客商的多维征信数据，为金融机构与贸易企业提供企业全景画像、信用报告、动态风险监控与 AI 智能问答能力，并通过围标串标排查、黑白灰名单、交易准入等模块支撑跨境交易的风控与合规管理。

## 技术栈

| 类别 | 选型 |
| --- | --- |
| 框架 | Vue 3.5（Composition API）+ Vite 6 |
| UI 组件 | Element Plus 2.9 + Element Plus Icons |
| 图表 | ECharts 5 |
| AI 对话 | Ant Design X Vue |
| 状态管理 | Pinia |
| 路由 | Vue Router 4（Hash 模式） |
| 数据 | 纯前端 Mock 数据（`src/data/mock.js`） |

## 功能模块

- **平台总览** — 业务全景数据看板与核心指标。
- **产品中心** — 企业全景画像（六维数据源）、信用报告、动态风险监控、AI 助手（智能问答）。
- **客户交易** — 交易对象、交易准入（准入申请单 / 现场核验单 / 围标串标排查）、信用评估（评级记录 / 分级标准 / 行业定制模型 / 授信策略）、交易监控（预警触发与推送）、交易管理、海外交易、运营管理。
- **数据中心** — 数据接入（接入向导闭环，含评估弹窗流程）、数据字典、数据质量、数据服务、运营治理。
- **配置与运营后台** — 用户权限、账号配置、客户管理、市场管理、营销管理、业务中心、运营分析。
- **账户中心** — 个人中心、消息通知、机构切换。

其他特性：

- 角色权限体系（admin / staff / client），不同角色可见模块不同
- 顶栏目录切换与面包屑联动、页面自适应（移动端断点收起侧栏）
- 搜索栏右侧布局、Tab 化模块切换、黑白灰名单闭环操作等交互优化

## 快速开始

```bash
npm install
npm run dev      # 开发环境 http://localhost:8200
npm run build    # 生产构建，产物输出至 dist/
npm run preview  # 本地预览构建产物
```

## 部署说明

项目通过 GitHub Pages 发布：`main` 分支存放源码，`gh-pages` 分支存放构建产物（`vite.config.js` 中 `base` 设为 `/ccx-overseas-credit/`）。更新 demo 时重新构建后将 `dist/` 内容推送到 `gh-pages` 分支即可。

## 目录结构

```
ccx-admin/
├── index.html
├── vite.config.js
└── src/
    ├── main.js            # 入口
    ├── App.vue
    ├── config/nav.js      # 导航分组与路由映射
    ├── router/index.js    # 路由定义
    ├── stores/role.js     # 角色状态（Pinia）
    ├── data/mock.js       # 全量 Mock 数据
    ├── styles/global.css  # 全局样式与响应式
    ├── layout/            # 主布局（侧栏/顶栏/面包屑）
    └── views/             # 26 个业务页面
```

> 本项目为前端演示，所有数据均为模拟数据，不含真实征信信息。
