# Industry Chain Stock Visualization Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a Vite + React + TypeScript V1 dashboard that visualizes the AI hardware industry chain, node-linked stocks, watchlist stocks, search, and a stock detail drawer using Mock data only.

**Architecture:** This is a single-page React app with local state in `src/App.tsx`. Mock domain data lives in `src/data/mockData.ts`, shared types live in `src/types/index.ts`, and focused components render the sidebar, chain graph, node cards, stock list, and stock drawer. The industry chain uses DOM cards for readable content and an SVG overlay for directional arrows.

**Tech Stack:** Vite, React, TypeScript, Vitest, React Testing Library, plain CSS.

---

## File Structure

- Create `package.json`: npm scripts and dependencies for Vite, React, TypeScript, Vitest, and Testing Library.
- Create `index.html`: Vite HTML entry.
- Create `tsconfig.json`: TypeScript app config.
- Create `tsconfig.node.json`: TypeScript config for Vite config.
- Create `vite.config.ts`: Vite React plugin and Vitest jsdom setup.
- Create `src/main.tsx`: React app mount.
- Create `src/App.tsx`: global UI state and page composition.
- Create `src/types/index.ts`: domain types.
- Create `src/data/mockData.ts`: AI hardware industry chain, node, stock, watchlist, and news data.
- Create `src/components/SectionToggle.tsx`: collapsible sidebar section.
- Create `src/components/Sidebar.tsx`: industry chain and watchlist navigation.
- Create `src/components/ChainNodeCard.tsx`: individual chain node card.
- Create `src/components/IndustryChainGraph.tsx`: horizontal graph with SVG arrows.
- Create `src/components/StockListPanel.tsx`: selected-node stock list and search.
- Create `src/components/StockDrawer.tsx`: right-side stock detail drawer.
- Create `src/index.css`: dashboard layout, responsive behavior, and animations.
- Create `src/App.test.tsx`: integration tests for default, node click, search, drawer, and drawer tag navigation behavior.
- Create `README.md`: startup and verification instructions.

## Task 1: Project Scaffolding

**Files:**
- Create: `package.json`
- Create: `index.html`
- Create: `tsconfig.json`
- Create: `tsconfig.node.json`
- Create: `vite.config.ts`
- Create: `src/main.tsx`

- [ ] **Step 1: Create package manifest**

Create `package.json` with this content:

```json
{
  "name": "industry-chain-stock-visualization",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "test": "vitest run",
    "test:watch": "vitest"
  },
  "dependencies": {
    "@vitejs/plugin-react": "^5.0.0",
    "vite": "^7.0.0",
    "typescript": "^5.8.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  },
  "devDependencies": {
    "@testing-library/jest-dom": "^6.6.0",
    "@testing-library/react": "^16.0.0",
    "@testing-library/user-event": "^14.6.0",
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "jsdom": "^26.0.0",
    "vitest": "^3.0.0"
  }
}
```

- [ ] **Step 2: Create Vite HTML entry**

Create `index.html` with this content:

```html
<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>产业链+股票可视化系统</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

- [ ] **Step 3: Create TypeScript configs**

Create `tsconfig.json` with this content:

```json
{
  "files": [],
  "references": [
    { "path": "./tsconfig.node.json" }
  ],
  "compilerOptions": {
    "target": "ES2022",
    "useDefineForClassFields": true,
    "lib": ["DOM", "DOM.Iterable", "ES2022"],
    "allowJs": false,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "types": ["vitest/globals", "@testing-library/jest-dom"]
  },
  "include": ["src"]
}
```

Create `tsconfig.node.json` with this content:

```json
{
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "allowSyntheticDefaultImports": true,
    "strict": true
  },
  "include": ["vite.config.ts"]
}
```

- [ ] **Step 4: Create Vite config**

Create `vite.config.ts` with this content:

```ts
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: []
  }
});
```

- [ ] **Step 5: Create React entry point**

Create `src/main.tsx` with this content:

```tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

- [ ] **Step 6: Install dependencies**

Run:

```bash
npm install
```

Expected: `node_modules` and `package-lock.json` are created, and npm exits with code `0`.

- [ ] **Step 7: Commit scaffolding**

Run:

```bash
git add package.json package-lock.json index.html tsconfig.json tsconfig.node.json vite.config.ts src/main.tsx
git commit -m "chore: scaffold React dashboard app"
```

Expected: commit succeeds.

## Task 2: Domain Types and Mock Data

**Files:**
- Create: `src/types/index.ts`
- Create: `src/data/mockData.ts`

- [ ] **Step 1: Define shared domain types**

Create `src/types/index.ts` with this content:

```ts
export type IndustryChain = {
  id: string;
  name: string;
  nodeIds: string[];
};

export type ChainNode = {
  id: string;
  name: string;
  description: string;
  stockCodes: string[];
};

export type StockNews = {
  title: string;
  source: string;
  date: string;
};

export type Stock = {
  code: string;
  name: string;
  summary: string;
  nodeIds: string[];
  news: StockNews[];
};
```

- [ ] **Step 2: Create complete Mock data**

Create `src/data/mockData.ts` with this content:

```ts
import type { ChainNode, IndustryChain, Stock } from '../types';

export const industryChains: IndustryChain[] = [
  {
    id: 'ai-hardware',
    name: 'AI硬件',
    nodeIds: [
      'smart-sensors',
      'ai-chip-design',
      'advanced-packaging',
      'ai-server-manufacturing',
      'liquid-cooling',
      'data-center',
      'ai-terminal'
    ]
  }
];

export const chainNodes: ChainNode[] = [
  {
    id: 'smart-sensors',
    name: '智能传感器',
    description: '环境感知与数据采集。',
    stockCodes: ['300782']
  },
  {
    id: 'ai-chip-design',
    name: 'AI芯片设计',
    description: 'GPU/FPGA/ASIC等加速芯片研发。',
    stockCodes: ['688256', '300474', '688008']
  },
  {
    id: 'advanced-packaging',
    name: '先进封装',
    description: '2.5D/3D封装与Chiplet技术。',
    stockCodes: ['002156', '603005', '688981']
  },
  {
    id: 'ai-server-manufacturing',
    name: 'AI服务器制造',
    description: '训练与推理服务器整机交付。',
    stockCodes: ['601138', '000977']
  },
  {
    id: 'liquid-cooling',
    name: '液冷散热',
    description: '液冷/浸没式散热方案。',
    stockCodes: ['300308', '300476']
  },
  {
    id: 'data-center',
    name: '数据中心',
    description: 'IDC基础设施与光模块。',
    stockCodes: ['300308', '600584']
  },
  {
    id: 'ai-terminal',
    name: 'AI终端应用',
    description: 'AI PC、手机、智能驾驶。',
    stockCodes: ['002594', '603986']
  }
];

export const stocks: Stock[] = [
  {
    code: '300782',
    name: '卓胜微',
    summary: '射频前端芯片供应商，覆盖智能终端感知与连接链路。',
    nodeIds: ['smart-sensors'],
    news: [
      { title: '射频前端产品线持续扩展', source: '证券时报', date: '2026-06-18' },
      { title: '公司披露新一代模组进展', source: '财联社', date: '2026-05-29' }
    ]
  },
  {
    code: '688256',
    name: '寒武纪',
    summary: 'AI芯片和基础软件平台公司，聚焦智能计算加速。',
    nodeIds: ['ai-chip-design'],
    news: [
      { title: '智能芯片需求维持高景气', source: '上海证券报', date: '2026-06-19' },
      { title: '机构关注国产AI算力产业链', source: '财联社', date: '2026-06-03' }
    ]
  },
  {
    code: '300474',
    name: '景嘉微',
    summary: '图形处理芯片设计企业，覆盖GPU相关应用方向。',
    nodeIds: ['ai-chip-design'],
    news: [
      { title: '图形处理芯片产品迭代推进', source: '证券时报', date: '2026-06-13' },
      { title: '国产GPU生态建设受关注', source: '第一财经', date: '2026-05-22' }
    ]
  },
  {
    code: '688008',
    name: '澜起科技',
    summary: '数据处理和互连芯片供应商，服务高性能计算与服务器场景。',
    nodeIds: ['ai-chip-design'],
    news: [
      { title: '服务器内存接口芯片需求回暖', source: '中国证券报', date: '2026-06-12' },
      { title: 'AI服务器带动互连芯片关注度提升', source: '财联社', date: '2026-05-30' }
    ]
  },
  {
    code: '002156',
    name: '通富微电',
    summary: '集成电路封测企业，布局先进封装与高性能芯片封测。',
    nodeIds: ['advanced-packaging'],
    news: [
      { title: '先进封装产能建设稳步推进', source: '证券时报', date: '2026-06-11' },
      { title: 'Chiplet产业链热度延续', source: '财联社', date: '2026-05-21' }
    ]
  },
  {
    code: '603005',
    name: '晶方科技',
    summary: '晶圆级封装服务商，覆盖传感器与半导体封装应用。',
    nodeIds: ['advanced-packaging'],
    news: [
      { title: '封装业务结构持续优化', source: '上海证券报', date: '2026-06-07' },
      { title: '传感器封装需求受终端复苏带动', source: '证券时报', date: '2026-05-18' }
    ]
  },
  {
    code: '688981',
    name: '中芯国际',
    summary: '晶圆代工龙头，支撑国产先进工艺与封装协同生态。',
    nodeIds: ['advanced-packaging'],
    news: [
      { title: '晶圆代工需求结构改善', source: '中国证券报', date: '2026-06-15' },
      { title: '国产半导体供应链关注度提升', source: '财联社', date: '2026-05-27' }
    ]
  },
  {
    code: '601138',
    name: '工业富联',
    summary: 'AI服务器与云计算设备制造商，承接训练与推理服务器整机需求。',
    nodeIds: ['ai-server-manufacturing'],
    news: [
      { title: 'AI服务器业务保持高增长预期', source: '证券时报', date: '2026-06-20' },
      { title: '云计算设备订单能见度提升', source: '财联社', date: '2026-06-02' }
    ]
  },
  {
    code: '000977',
    name: '浪潮信息',
    summary: '服务器整机和解决方案供应商，覆盖AI训练与推理基础设施。',
    nodeIds: ['ai-server-manufacturing'],
    news: [
      { title: 'AI服务器产品矩阵持续完善', source: '上海证券报', date: '2026-06-17' },
      { title: '算力基础设施招标回暖', source: '证券时报', date: '2026-05-25' }
    ]
  },
  {
    code: '300308',
    name: '中际旭创',
    summary: '高速光模块供应商，同时受益于数据中心升级与散热链路配套需求。',
    nodeIds: ['liquid-cooling', 'data-center'],
    news: [
      { title: '高速光模块需求维持强劲', source: '财联社', date: '2026-06-21' },
      { title: '数据中心互连升级推动产业链扩容', source: '中国证券报', date: '2026-06-01' }
    ]
  },
  {
    code: '300476',
    name: '胜宏科技',
    summary: '高端PCB供应商，服务服务器、通信和散热配套电子系统。',
    nodeIds: ['liquid-cooling'],
    news: [
      { title: '高端PCB订单结构改善', source: '证券时报', date: '2026-06-09' },
      { title: 'AI硬件链带动板卡需求', source: '第一财经', date: '2026-05-19' }
    ]
  },
  {
    code: '600584',
    name: '长电科技',
    summary: '封测服务商，覆盖高性能计算、通信与数据中心芯片封测。',
    nodeIds: ['data-center'],
    news: [
      { title: '封测景气度随AI需求修复', source: '上海证券报', date: '2026-06-14' },
      { title: '先进封装业务成为机构关注焦点', source: '财联社', date: '2026-05-23' }
    ]
  },
  {
    code: '002594',
    name: '比亚迪',
    summary: '新能源汽车和智能终端制造企业，覆盖智能驾驶与AI终端应用。',
    nodeIds: ['ai-terminal'],
    news: [
      { title: '智能驾驶功能持续迭代', source: '证券时报', date: '2026-06-16' },
      { title: '终端智能化成为车企竞争重点', source: '第一财经', date: '2026-05-28' }
    ]
  },
  {
    code: '603986',
    name: '兆易创新',
    summary: '存储与MCU芯片供应商，服务AI终端、消费电子和工业控制。',
    nodeIds: ['ai-terminal'],
    news: [
      { title: '存储与MCU需求边际改善', source: '中国证券报', date: '2026-06-10' },
      { title: 'AI终端拉动边缘芯片关注', source: '财联社', date: '2026-05-20' }
    ]
  },
  {
    code: '001389',
    name: '广合科技',
    summary: 'PCB制造企业，服务通信、服务器和工业控制等场景。',
    nodeIds: [],
    news: [
      { title: '服务器PCB产业链热度提升', source: '证券时报', date: '2026-06-08' },
      { title: '公司关注高端应用客户拓展', source: '财联社', date: '2026-05-24' }
    ]
  },
  {
    code: '301511',
    name: '德福科技',
    summary: '电解铜箔供应商，主要服务新能源电池材料链。',
    nodeIds: [],
    news: [
      { title: '铜箔行业供需格局修复', source: '上海证券报', date: '2026-06-05' },
      { title: '新能源材料板块分化延续', source: '第一财经', date: '2026-05-17' }
    ]
  },
  {
    code: '603259',
    name: '药明康德',
    summary: '医药研发服务企业，与本期AI硬件产业链暂无直接节点关联。',
    nodeIds: [],
    news: [
      { title: '医药外包服务需求温和修复', source: '中国证券报', date: '2026-06-04' },
      { title: '创新药产业链关注度回升', source: '证券时报', date: '2026-05-16' }
    ]
  },
  {
    code: '600183',
    name: '生益科技',
    summary: '覆铜板与电子材料供应商，服务通信、服务器和消费电子。',
    nodeIds: [],
    news: [
      { title: '高频高速材料需求受AI服务器拉动', source: '证券时报', date: '2026-06-06' },
      { title: '电子材料景气度边际改善', source: '财联社', date: '2026-05-26' }
    ]
  }
];

export const watchlistCodes = ['001389', '301511', '603259', '002594', '601138', '600183'];
```

- [ ] **Step 3: Run TypeScript build**

Run:

```bash
npm run build
```

Expected: TypeScript currently fails because `src/App.tsx` and `src/index.css` do not exist yet, or Vite cannot resolve `./App` and `./index.css`. This failure confirms the entry point is wired to files that later tasks will create.

- [ ] **Step 4: Commit domain model**

Run:

```bash
git add src/types/index.ts src/data/mockData.ts
git commit -m "feat: add mock industry chain data"
```

Expected: commit succeeds.

## Task 3: Integration Tests for Required Behaviors

**Files:**
- Create: `src/App.test.tsx`

- [ ] **Step 1: Write integration tests before implementation**

Create `src/App.test.tsx` with this content:

```tsx
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

describe('Industry chain stock dashboard', () => {
  it('shows the AI hardware chain by default without the stock list panel', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'AI硬件产业链' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /智能传感器/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /AI终端应用/ })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: /关联股票/ })).not.toBeInTheDocument();
  });

  it('opens the selected node stock list and filters stocks by code', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /AI芯片设计/ }));
    expect(screen.getByRole('heading', { name: 'AI芯片设计 · 关联股票' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /688256 寒武纪/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /300474 景嘉微/ })).toBeInTheDocument();

    await user.type(screen.getByRole('searchbox', { name: '搜索股票' }), '300474');
    expect(screen.queryByRole('button', { name: /688256 寒武纪/ })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /300474 景嘉微/ })).toBeInTheDocument();
  });

  it('opens the stock drawer from the list and renders news in descending date order', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /AI服务器制造/ }));
    await user.click(screen.getByRole('button', { name: /601138 工业富联/ }));

    const drawer = screen.getByRole('dialog', { name: /工业富联详情/ });
    expect(within(drawer).getByText('601138')).toBeInTheDocument();
    expect(within(drawer).getByText('AI服务器制造')).toBeInTheDocument();

    const newsItems = within(drawer).getAllByRole('listitem');
    expect(newsItems[0]).toHaveTextContent('2026-06-20');
    expect(newsItems[1]).toHaveTextContent('2026-06-02');
  });

  it('opens watchlist stocks and shows empty node tags for unrelated stocks', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /603259 药明康德/ }));

    const drawer = screen.getByRole('dialog', { name: /药明康德详情/ });
    expect(within(drawer).getByText('暂无关联节点')).toBeInTheDocument();
  });

  it('clicks a drawer node tag to highlight that node and update the stock list', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /002594 比亚迪/ }));
    const drawer = screen.getByRole('dialog', { name: /比亚迪详情/ });

    await user.click(within(drawer).getByRole('button', { name: 'AI终端应用' }));

    expect(screen.getByRole('heading', { name: 'AI终端应用 · 关联股票' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /002594 比亚迪/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /603986 兆易创新/ })).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run tests to verify they fail for missing implementation**

Run:

```bash
npm test
```

Expected: FAIL because `src/App.tsx` does not exist. This is the intended red step.

- [ ] **Step 3: Commit tests**

Run:

```bash
git add src/App.test.tsx
git commit -m "test: define dashboard interactions"
```

Expected: commit succeeds.

## Task 4: App State and Sidebar

**Files:**
- Create: `src/App.tsx`
- Create: `src/components/SectionToggle.tsx`
- Create: `src/components/Sidebar.tsx`
- Create: `src/index.css`

- [ ] **Step 1: Create collapsible section component**

Create `src/components/SectionToggle.tsx` with this content:

```tsx
import type { ReactNode } from 'react';

type SectionToggleProps = {
  title: string;
  isOpen: boolean;
  onToggle: () => void;
  children: ReactNode;
};

export default function SectionToggle({ title, isOpen, onToggle, children }: SectionToggleProps) {
  return (
    <section className="sidebar-section">
      <button className="section-toggle" type="button" onClick={onToggle} aria-expanded={isOpen}>
        <span>{title}</span>
        <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
      </button>
      {isOpen ? <div className="section-body">{children}</div> : null}
    </section>
  );
}
```

- [ ] **Step 2: Create sidebar component**

Create `src/components/Sidebar.tsx` with this content:

```tsx
import type { Dispatch, SetStateAction } from 'react';
import type { IndustryChain, Stock } from '../types';
import SectionToggle from './SectionToggle';

type SidebarProps = {
  chains: IndustryChain[];
  selectedChainId: string;
  watchlistStocks: Stock[];
  sectionsOpen: {
    chains: boolean;
    watchlist: boolean;
  };
  setSectionsOpen: Dispatch<SetStateAction<{ chains: boolean; watchlist: boolean }>>;
  onSelectChain: (chainId: string) => void;
  onSelectStock: (stockCode: string) => void;
};

export default function Sidebar({
  chains,
  selectedChainId,
  watchlistStocks,
  sectionsOpen,
  setSectionsOpen,
  onSelectChain,
  onSelectStock
}: SidebarProps) {
  return (
    <aside className="sidebar" aria-label="左侧导航">
      <div className="brand-block">
        <p className="eyebrow">V1 Dashboard</p>
        <h1>产业链+股票</h1>
      </div>

      <SectionToggle
        title="产业链"
        isOpen={sectionsOpen.chains}
        onToggle={() => setSectionsOpen((current) => ({ ...current, chains: !current.chains }))}
      >
        <div className="nav-list">
          {chains.map((chain) => (
            <button
              className={chain.id === selectedChainId ? 'nav-item active' : 'nav-item'}
              key={chain.id}
              type="button"
              onClick={() => onSelectChain(chain.id)}
            >
              {chain.name}
            </button>
          ))}
        </div>
      </SectionToggle>

      <SectionToggle
        title="自选股"
        isOpen={sectionsOpen.watchlist}
        onToggle={() => setSectionsOpen((current) => ({ ...current, watchlist: !current.watchlist }))}
      >
        <div className="nav-list">
          {watchlistStocks.map((stock) => (
            <button className="nav-item stock-nav-item" key={stock.code} type="button" onClick={() => onSelectStock(stock.code)}>
              <span>{stock.code}</span>
              <strong>{stock.name}</strong>
            </button>
          ))}
        </div>
      </SectionToggle>
    </aside>
  );
}
```

- [ ] **Step 3: Create initial App composition**

Create `src/App.tsx` with this content:

```tsx
import { useMemo, useState } from 'react';
import Sidebar from './components/Sidebar';
import { chainNodes, industryChains, stocks, watchlistCodes } from './data/mockData';

export default function App() {
  const [selectedChainId, setSelectedChainId] = useState('ai-hardware');
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [selectedStockCode, setSelectedStockCode] = useState<string | null>(null);
  const [stockSearch, setStockSearch] = useState('');
  const [sectionsOpen, setSectionsOpen] = useState({ chains: true, watchlist: true });

  const selectedChain = industryChains.find((chain) => chain.id === selectedChainId) ?? industryChains[0];
  const orderedNodes = selectedChain.nodeIds
    .map((nodeId) => chainNodes.find((node) => node.id === nodeId))
    .filter((node): node is NonNullable<typeof node> => Boolean(node));
  const selectedNode = selectedNodeId ? chainNodes.find((node) => node.id === selectedNodeId) ?? null : null;
  const selectedStock = selectedStockCode ? stocks.find((stock) => stock.code === selectedStockCode) ?? null : null;
  const watchlistStocks = watchlistCodes
    .map((code) => stocks.find((stock) => stock.code === code))
    .filter((stock): stock is NonNullable<typeof stock> => Boolean(stock));

  const selectedNodeStocks = useMemo(() => {
    if (!selectedNode) {
      return [];
    }
    return selectedNode.stockCodes
      .map((code) => stocks.find((stock) => stock.code === code))
      .filter((stock): stock is NonNullable<typeof stock> => Boolean(stock));
  }, [selectedNode]);

  const handleSelectChain = (chainId: string) => {
    setSelectedChainId(chainId);
    setSelectedNodeId(null);
    setSelectedStockCode(null);
    setStockSearch('');
  };

  const handleSelectNode = (nodeId: string) => {
    setSelectedNodeId(nodeId);
    setStockSearch('');
  };

  return (
    <div className="app-shell">
      <Sidebar
        chains={industryChains}
        selectedChainId={selectedChainId}
        watchlistStocks={watchlistStocks}
        sectionsOpen={sectionsOpen}
        setSectionsOpen={setSectionsOpen}
        onSelectChain={handleSelectChain}
        onSelectStock={setSelectedStockCode}
      />
      <main className="main-content">
        <section className={selectedNode ? 'workspace split' : 'workspace'}>
          <header className="workspace-header">
            <div>
              <p className="eyebrow">Industry Chain</p>
              <h2>AI硬件产业链</h2>
            </div>
            <span className="chain-count">{orderedNodes.length} 个环节</span>
          </header>
          <div className="staging-panel">
            图谱组件将在下一任务接入。当前节点数：{orderedNodes.length}
          </div>
          {selectedNode ? (
            <div className="staging-panel">
              {selectedNode.name} 关联股票数：{selectedNodeStocks.length}；搜索词：{stockSearch}
            </div>
          ) : null}
        </section>
        {selectedStock ? (
          <div role="dialog" aria-label={`${selectedStock.name}详情`} className="drawer open">
            <button type="button" onClick={() => setSelectedStockCode(null)}>关闭</button>
            <h2>{selectedStock.name}</h2>
            <p>{selectedStock.code}</p>
          </div>
        ) : null}
      </main>
    </div>
  );
}
```

- [ ] **Step 4: Create minimal CSS foundation**

Create `src/index.css` with this content:

```css
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Inter, "PingFang SC", "Microsoft YaHei", Arial, sans-serif;
  color: #162033;
  background: #f5f7fb;
}

button,
input {
  font: inherit;
}

.app-shell {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 260px minmax(0, 1fr);
}

.sidebar {
  border-right: 1px solid #dbe3ef;
  background: #ffffff;
  padding: 22px 18px;
}

.brand-block h1,
.workspace-header h2 {
  margin: 0;
}

.eyebrow {
  margin: 0 0 6px;
  color: #5f708a;
  font-size: 12px;
  text-transform: uppercase;
}

.sidebar-section {
  margin-top: 22px;
}

.section-toggle,
.nav-item {
  width: 100%;
  border: 0;
  background: transparent;
  cursor: pointer;
}

.section-toggle {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  color: #334155;
  font-weight: 700;
}

.section-body {
  display: grid;
  gap: 8px;
}

.nav-list {
  display: grid;
  gap: 8px;
}

.nav-item {
  border-radius: 8px;
  padding: 10px 12px;
  text-align: left;
  color: #334155;
}

.nav-item:hover,
.nav-item.active {
  background: #e8f2ff;
  color: #075985;
}

.stock-nav-item {
  display: grid;
  gap: 2px;
}

.main-content {
  position: relative;
  overflow: hidden;
}

.workspace {
  min-height: 100vh;
  padding: 28px;
}

.workspace-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.chain-count {
  border: 1px solid #c9d7e8;
  border-radius: 999px;
  padding: 6px 10px;
  color: #31506f;
  background: #ffffff;
}

.staging-panel,
.drawer {
  border: 1px solid #dbe3ef;
  border-radius: 8px;
  background: #ffffff;
  margin-top: 20px;
  padding: 18px;
}

.drawer {
  position: fixed;
  top: 0;
  right: 0;
  width: min(420px, 100vw);
  height: 100vh;
  box-shadow: -18px 0 36px rgba(15, 23, 42, 0.12);
}
```

- [ ] **Step 5: Run tests and build**

Run:

```bash
npm test
npm run build
```

Expected: tests still fail because graph/list/drawer behaviors are incomplete; build passes because all imports resolve.

- [ ] **Step 6: Commit app shell**

Run:

```bash
git add src/App.tsx src/components/SectionToggle.tsx src/components/Sidebar.tsx src/index.css
git commit -m "feat: add dashboard shell and sidebar"
```

Expected: commit succeeds.

## Task 5: Industry Chain Graph

**Files:**
- Create: `src/components/ChainNodeCard.tsx`
- Create: `src/components/IndustryChainGraph.tsx`
- Modify: `src/App.tsx`
- Modify: `src/index.css`

- [ ] **Step 1: Create chain node card**

Create `src/components/ChainNodeCard.tsx` with this content:

```tsx
import type { ChainNode } from '../types';

type ChainNodeCardProps = {
  node: ChainNode;
  isSelected: boolean;
  isDimmed: boolean;
  onSelect: (nodeId: string) => void;
};

export default function ChainNodeCard({ node, isSelected, isDimmed, onSelect }: ChainNodeCardProps) {
  return (
    <button
      type="button"
      className={[
        'chain-node-card',
        isSelected ? 'selected' : '',
        isDimmed ? 'dimmed' : ''
      ].filter(Boolean).join(' ')}
      onClick={() => onSelect(node.id)}
      aria-pressed={isSelected}
      aria-label={`${node.name}，${node.stockCodes.length}只关联股票`}
    >
      <span className="node-name">{node.name}</span>
      <span className="node-description">{node.description}</span>
      <span className="node-count">{node.stockCodes.length} 只股票</span>
    </button>
  );
}
```

- [ ] **Step 2: Create graph with SVG arrows**

Create `src/components/IndustryChainGraph.tsx` with this content:

```tsx
import type { ChainNode } from '../types';
import ChainNodeCard from './ChainNodeCard';

type IndustryChainGraphProps = {
  nodes: ChainNode[];
  selectedNodeId: string | null;
  onSelectNode: (nodeId: string) => void;
};

export default function IndustryChainGraph({ nodes, selectedNodeId, onSelectNode }: IndustryChainGraphProps) {
  return (
    <div className="graph-panel" aria-label="AI硬件产业链流向图">
      <svg className="graph-arrows" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <marker id="arrow-head" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#7a8da7" />
          </marker>
        </defs>
        {nodes.slice(0, -1).map((node, index) => {
          const gap = 100 / nodes.length;
          const x1 = gap * index + gap * 0.78;
          const x2 = gap * (index + 1) + gap * 0.22;
          return (
            <line
              key={node.id}
              x1={x1}
              y1="6"
              x2={x2}
              y2="6"
              stroke="#7a8da7"
              strokeWidth="0.45"
              markerEnd="url(#arrow-head)"
            />
          );
        })}
      </svg>
      <div className="chain-node-row">
        {nodes.map((node) => (
          <ChainNodeCard
            key={node.id}
            node={node}
            isSelected={selectedNodeId === node.id}
            isDimmed={Boolean(selectedNodeId && selectedNodeId !== node.id)}
            onSelect={onSelectNode}
          />
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Replace the temporary graph panel in App**

Modify `src/App.tsx` by importing `IndustryChainGraph` and replacing the temporary graph panel with:

```tsx
<IndustryChainGraph nodes={orderedNodes} selectedNodeId={selectedNodeId} onSelectNode={handleSelectNode} />
```

The top imports become:

```tsx
import { useMemo, useState } from 'react';
import IndustryChainGraph from './components/IndustryChainGraph';
import Sidebar from './components/Sidebar';
import { chainNodes, industryChains, stocks, watchlistCodes } from './data/mockData';
```

- [ ] **Step 4: Add graph styles**

Append this CSS to `src/index.css`:

```css
.graph-panel {
  position: relative;
  margin-top: 24px;
  min-height: 260px;
  border: 1px solid #dbe3ef;
  border-radius: 8px;
  background: #ffffff;
  padding: 34px 28px;
  overflow-x: auto;
}

.graph-arrows {
  position: absolute;
  left: 28px;
  right: 28px;
  top: 122px;
  width: calc(100% - 56px);
  height: 24px;
  pointer-events: none;
}

.chain-node-row {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: repeat(7, minmax(138px, 1fr));
  gap: 28px;
  min-width: 1120px;
}

.chain-node-card {
  min-height: 178px;
  border: 1px solid #cdd9e8;
  border-radius: 8px;
  padding: 16px;
  background: #ffffff;
  color: #162033;
  text-align: left;
  cursor: pointer;
  display: grid;
  grid-template-rows: auto 1fr auto;
  gap: 12px;
  transition: transform 160ms ease, box-shadow 160ms ease, border-color 180ms ease, opacity 180ms ease, background 180ms ease;
}

.chain-node-card:hover {
  transform: scale(1.03);
  box-shadow: 0 14px 30px rgba(15, 23, 42, 0.12);
}

.chain-node-card.selected {
  border-color: #0f84d8;
  background: #eef7ff;
  box-shadow: 0 16px 34px rgba(15, 132, 216, 0.18);
}

.chain-node-card.dimmed {
  opacity: 0.42;
}

.node-name {
  font-weight: 800;
  font-size: 16px;
}

.node-description {
  color: #5f708a;
  line-height: 1.55;
}

.node-count {
  justify-self: start;
  border-radius: 999px;
  background: #e7f1fb;
  color: #075985;
  padding: 5px 9px;
  font-size: 12px;
  font-weight: 700;
}
```

- [ ] **Step 5: Run tests**

Run:

```bash
npm test
```

Expected: default graph test passes. Tests requiring stock list and full drawer still fail.

- [ ] **Step 6: Commit graph**

Run:

```bash
git add src/App.tsx src/components/ChainNodeCard.tsx src/components/IndustryChainGraph.tsx src/index.css
git commit -m "feat: render industry chain graph"
```

Expected: commit succeeds.

## Task 6: Selected Node Stock List and Search

**Files:**
- Create: `src/components/StockListPanel.tsx`
- Modify: `src/App.tsx`
- Modify: `src/index.css`

- [ ] **Step 1: Create stock list panel**

Create `src/components/StockListPanel.tsx` with this content:

```tsx
import type { ChainNode, Stock } from '../types';

type StockListPanelProps = {
  node: ChainNode;
  stocks: Stock[];
  search: string;
  onSearchChange: (value: string) => void;
  onSelectStock: (stockCode: string) => void;
};

export default function StockListPanel({ node, stocks, search, onSearchChange, onSelectStock }: StockListPanelProps) {
  const normalizedSearch = search.trim().toLowerCase();
  const filteredStocks = stocks.filter((stock) => {
    const target = `${stock.code} ${stock.name} ${stock.summary}`.toLowerCase();
    return target.includes(normalizedSearch);
  });

  return (
    <section className="stock-list-panel" aria-label={`${node.name}关联股票列表`}>
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Selected Node</p>
          <h3>{node.name} · 关联股票</h3>
        </div>
        <input
          className="stock-search"
          type="search"
          aria-label="搜索股票"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>
      <div className="stock-list">
        {filteredStocks.map((stock) => (
          <button className="stock-row" key={stock.code} type="button" onClick={() => onSelectStock(stock.code)}>
            <span className="stock-code">{stock.code}</span>
            <strong>{stock.name}</strong>
            <span>{stock.summary}</span>
          </button>
        ))}
        {filteredStocks.length === 0 ? <p className="empty-state">没有匹配的股票</p> : null}
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Wire stock list into App**

Modify `src/App.tsx` by importing `StockListPanel`:

```tsx
import StockListPanel from './components/StockListPanel';
```

Replace the temporary selected-node panel with:

```tsx
{selectedNode ? (
  <StockListPanel
    node={selectedNode}
    stocks={selectedNodeStocks}
    search={stockSearch}
    onSearchChange={setStockSearch}
    onSelectStock={setSelectedStockCode}
  />
) : null}
```

- [ ] **Step 3: Add stock list styles**

Append this CSS to `src/index.css`:

```css
.workspace.split .graph-panel {
  min-height: 220px;
}

.stock-list-panel {
  margin-top: 20px;
  border: 1px solid #dbe3ef;
  border-radius: 8px;
  background: #ffffff;
  padding: 18px;
  animation: panel-in 220ms ease both;
}

@keyframes panel-in {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.panel-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
}

.panel-heading h3 {
  margin: 0;
}

.stock-search {
  width: min(320px, 100%);
  border: 1px solid #c9d7e8;
  border-radius: 8px;
  padding: 10px 12px;
  outline: none;
}

.stock-search:focus {
  border-color: #0f84d8;
  box-shadow: 0 0 0 3px rgba(15, 132, 216, 0.14);
}

.stock-list {
  display: grid;
  gap: 10px;
  margin-top: 16px;
}

.stock-row {
  display: grid;
  grid-template-columns: 90px 120px minmax(0, 1fr);
  align-items: center;
  gap: 14px;
  width: 100%;
  border: 1px solid #e0e7f1;
  border-radius: 8px;
  background: #fbfdff;
  padding: 12px 14px;
  color: #334155;
  text-align: left;
  cursor: pointer;
  transition: border-color 160ms ease, background 160ms ease, transform 160ms ease;
}

.stock-row:hover {
  border-color: #0f84d8;
  background: #f1f8ff;
  transform: translateY(-1px);
}

.stock-code {
  color: #075985;
  font-weight: 800;
}

.empty-state {
  margin: 8px 0 0;
  color: #5f708a;
}
```

- [ ] **Step 4: Run tests**

Run:

```bash
npm test
```

Expected: default graph and selected-node search tests pass. Drawer tests still fail.

- [ ] **Step 5: Commit stock list**

Run:

```bash
git add src/App.tsx src/components/StockListPanel.tsx src/index.css
git commit -m "feat: add selected node stock list"
```

Expected: commit succeeds.

## Task 7: Stock Drawer and Node Tag Navigation

**Files:**
- Create: `src/components/StockDrawer.tsx`
- Modify: `src/App.tsx`
- Modify: `src/index.css`

- [ ] **Step 1: Create stock drawer component**

Create `src/components/StockDrawer.tsx` with this content:

```tsx
import type { ChainNode, Stock } from '../types';

type StockDrawerProps = {
  stock: Stock;
  nodes: ChainNode[];
  onClose: () => void;
  onSelectNode: (nodeId: string) => void;
};

export default function StockDrawer({ stock, nodes, onClose, onSelectNode }: StockDrawerProps) {
  const relatedNodes = stock.nodeIds
    .map((nodeId) => nodes.find((node) => node.id === nodeId))
    .filter((node): node is ChainNode => Boolean(node));
  const sortedNews = [...stock.news].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <aside className="stock-drawer" role="dialog" aria-modal="false" aria-label={`${stock.name}详情`}>
      <div className="drawer-header">
        <div>
          <p className="eyebrow">Stock Detail</p>
          <h2>{stock.name}</h2>
          <span className="drawer-code">{stock.code}</span>
        </div>
        <button className="icon-button" type="button" onClick={onClose} aria-label="关闭股票详情">
          ×
        </button>
      </div>

      <p className="stock-summary">{stock.summary}</p>

      <section className="drawer-section">
        <h3>所属产业链节点</h3>
        {relatedNodes.length > 0 ? (
          <div className="tag-list">
            {relatedNodes.map((node) => (
              <button className="node-tag" key={node.id} type="button" onClick={() => onSelectNode(node.id)}>
                {node.name}
              </button>
            ))}
          </div>
        ) : (
          <p className="empty-state">暂无关联节点</p>
        )}
      </section>

      <section className="drawer-section">
        <h3>相关新闻</h3>
        <ul className="news-list">
          {sortedNews.map((item) => (
            <li key={`${item.date}-${item.title}`}>
              <time>{item.date}</time>
              <strong>{item.title}</strong>
              <span>{item.source}</span>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
}
```

- [ ] **Step 2: Wire drawer into App**

Modify `src/App.tsx` by importing `StockDrawer`:

```tsx
import StockDrawer from './components/StockDrawer';
```

Add this handler below `handleSelectNode`:

```tsx
const handleDrawerNodeSelect = (nodeId: string) => {
  setSelectedNodeId(nodeId);
  setStockSearch('');
};
```

Replace the temporary dialog block with:

```tsx
{selectedStock ? (
  <StockDrawer
    stock={selectedStock}
    nodes={chainNodes}
    onClose={() => setSelectedStockCode(null)}
    onSelectNode={handleDrawerNodeSelect}
  />
) : null}
```

- [ ] **Step 3: Add drawer styles**

Append this CSS to `src/index.css`:

```css
.stock-drawer {
  position: fixed;
  top: 0;
  right: 0;
  z-index: 20;
  width: min(430px, 100vw);
  height: 100vh;
  overflow-y: auto;
  border-left: 1px solid #dbe3ef;
  background: #ffffff;
  box-shadow: -18px 0 36px rgba(15, 23, 42, 0.14);
  padding: 24px;
  animation: drawer-in 240ms ease both;
}

@keyframes drawer-in {
  from {
    transform: translateX(100%);
  }
  to {
    transform: translateX(0);
  }
}

.drawer-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}

.drawer-header h2 {
  margin: 0 0 8px;
}

.drawer-code {
  color: #075985;
  font-weight: 800;
}

.icon-button {
  width: 34px;
  height: 34px;
  border: 1px solid #d4deeb;
  border-radius: 8px;
  background: #ffffff;
  cursor: pointer;
  font-size: 22px;
  line-height: 1;
}

.stock-summary {
  margin: 22px 0;
  color: #334155;
  line-height: 1.7;
}

.drawer-section {
  border-top: 1px solid #e0e7f1;
  padding-top: 18px;
  margin-top: 18px;
}

.drawer-section h3 {
  margin: 0 0 12px;
  font-size: 15px;
}

.tag-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.node-tag {
  border: 1px solid #b8d8f3;
  border-radius: 999px;
  background: #eef7ff;
  color: #075985;
  padding: 7px 10px;
  cursor: pointer;
  font-weight: 700;
}

.news-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 12px;
}

.news-list li {
  display: grid;
  gap: 5px;
  border: 1px solid #e0e7f1;
  border-radius: 8px;
  padding: 12px;
  background: #fbfdff;
}

.news-list time {
  color: #5f708a;
  font-size: 12px;
}
```

- [ ] **Step 4: Run tests**

Run:

```bash
npm test
```

Expected: all integration tests pass.

- [ ] **Step 5: Commit drawer**

Run:

```bash
git add src/App.tsx src/components/StockDrawer.tsx src/index.css
git commit -m "feat: add stock detail drawer"
```

Expected: commit succeeds.

## Task 8: Responsive Polish, README, and Final Verification

**Files:**
- Modify: `src/index.css`
- Create: `README.md`

- [ ] **Step 1: Add responsive polish**

Append this CSS to `src/index.css`:

```css
@media (max-width: 1080px) {
  .app-shell {
    grid-template-columns: 220px minmax(0, 1fr);
  }

  .sidebar {
    padding: 18px 14px;
  }

  .workspace {
    padding: 22px;
  }

  .panel-heading {
    align-items: stretch;
    flex-direction: column;
  }

  .stock-row {
    grid-template-columns: 84px 104px minmax(0, 1fr);
  }
}

@media (max-width: 760px) {
  .app-shell {
    grid-template-columns: 1fr;
  }

  .sidebar {
    position: relative;
    border-right: 0;
    border-bottom: 1px solid #dbe3ef;
  }

  .workspace {
    min-height: auto;
    padding: 18px;
  }

  .workspace-header {
    align-items: flex-start;
    flex-direction: column;
  }

  .graph-panel {
    padding: 24px 18px;
  }

  .graph-arrows {
    left: 18px;
    right: 18px;
    width: calc(100% - 36px);
  }

  .stock-row {
    grid-template-columns: 1fr;
    gap: 6px;
  }
}
```

- [ ] **Step 2: Create startup instructions**

Create `README.md` with this content:

```md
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
```

- [ ] **Step 3: Run final tests and build**

Run:

```bash
npm test
npm run build
```

Expected: both commands exit with code `0`.

- [ ] **Step 4: Start dev server**

Run:

```bash
npm run dev -- --host 127.0.0.1
```

Expected: Vite prints a local URL such as `http://127.0.0.1:5173/`.

- [ ] **Step 5: Manual browser check**

Open the Vite URL and verify:

- Default view shows the left sidebar and AI hardware graph only.
- Clicking `AI芯片设计` highlights that node, dims other nodes, and opens the stock list.
- Searching `300474` leaves only `景嘉微`.
- Clicking `工业富联` opens the drawer with code `601138`, node tag `AI服务器制造`, and two news items in descending date order.
- Clicking watchlist `药明康德` opens the drawer and shows `暂无关联节点`.
- Clicking drawer tag `AI终端应用` updates the graph highlight and stock list.

- [ ] **Step 6: Commit polish and docs**

Run:

```bash
git add src/index.css README.md
git commit -m "docs: add startup instructions"
```

Expected: commit succeeds.

## Self-Review

- Spec coverage: The plan covers the greenfield Vite React app, AI hardware chain, fixed sidebar, collapsible sections, default graph-only state, node click split view, stock search, right-side drawer, node tags, news ordering, Mock data, transitions, and startup instructions.
- Red flag scan: No plan step contains unfinished markers or unspecified edge handling.
- Type consistency: The plan consistently uses `IndustryChain`, `ChainNode`, `Stock`, `StockNews`, `nodeIds`, `stockCodes`, `selectedNodeId`, `selectedStockCode`, and `stockSearch`.
