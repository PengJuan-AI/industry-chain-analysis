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
