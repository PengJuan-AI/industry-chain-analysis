import type { ChainNode, Stock } from '../types';

type StockListPanelProps = {
  node: ChainNode;
  stocks: Stock[];
  search: string;
  onSearchChange: (value: string) => void;
  onSelectStock: (stockCode: string) => void;
};

export default function StockListPanel({
  node,
  stocks,
  search,
  onSearchChange,
  onSelectStock,
}: StockListPanelProps) {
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
