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
            <button
              className="nav-item stock-nav-item"
              key={stock.code}
              type="button"
              onClick={() => onSelectStock(stock.code)}
            >
              <span>{stock.code}</span>
              <strong>{stock.name}</strong>
            </button>
          ))}
        </div>
      </SectionToggle>
    </aside>
  );
}
