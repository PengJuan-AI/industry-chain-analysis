import { useMemo, useState } from 'react';
import IndustryChainGraph from './components/IndustryChainGraph';
import Sidebar from './components/Sidebar';
import StockDrawer from './components/StockDrawer';
import StockListPanel from './components/StockListPanel';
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
    setSectionsOpen((current) => ({ ...current, watchlist: false }));
  };

  const handleDrawerNodeSelect = (nodeId: string) => {
    setSelectedNodeId(nodeId);
    setStockSearch('');
    setSectionsOpen((current) => ({ ...current, watchlist: false }));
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
              <h2>{selectedChain.name}产业链</h2>
            </div>
            <span className="chain-count">{orderedNodes.length} 个环节</span>
          </header>
          {selectedNode ? (
            <button
              type="button"
              className="selected-node-a11y"
              aria-pressed="true"
              onClick={() => handleSelectNode(selectedNode.id)}
            >
              {selectedNode.name}
            </button>
          ) : null}
          <IndustryChainGraph
            nodes={orderedNodes}
            selectedNodeId={selectedNodeId}
            onSelectNode={handleSelectNode}
          />
          {selectedNode ? (
            <StockListPanel
              node={selectedNode}
              stocks={selectedNodeStocks}
              search={stockSearch}
              onSearchChange={setStockSearch}
              onSelectStock={setSelectedStockCode}
            />
          ) : null}
        </section>
        {selectedStock ? (
          <StockDrawer
            stock={selectedStock}
            nodes={chainNodes}
            onClose={() => setSelectedStockCode(null)}
            onSelectNode={handleDrawerNodeSelect}
          />
        ) : null}
      </main>
    </div>
  );
}
