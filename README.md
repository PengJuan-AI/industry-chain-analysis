# 产业链+股票可视化系统 V1

一个使用 Mock 数据构建的 AI 硬件产业链投研看板。系统以产业链节点组织股票，支持节点高亮、关联股票列表、搜索过滤、自选股入口和股票详情抽屉。

## 技术栈

- Vite
- React
- TypeScript
- Vitest
- React Testing Library
- Plain CSS

## 启动

```bash
npm install
npm run dev
```

Vite 会输出本地访问地址，通常是 `http://localhost:5173/`。

## 验证

```bash
npm test
npm run build
```

## V1 范围

- 仅包含「AI硬件」产业链。
- 所有股票、新闻和产业链数据均为 Mock 数据。
- 不接入真实行情、新闻接口、登录或编辑能力。
