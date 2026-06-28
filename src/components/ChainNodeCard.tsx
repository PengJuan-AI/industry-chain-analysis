import type { ChainNode } from '../types';

type ChainNodeCardProps = {
  node: ChainNode;
  isSelected: boolean;
  isDimmed: boolean;
  onSelect: (nodeId: string) => void;
};

export default function ChainNodeCard({
  node,
  isSelected,
  isDimmed,
  onSelect
}: ChainNodeCardProps) {
  return (
    <button
      type="button"
      className={['chain-node-card', isSelected ? 'selected' : '', isDimmed ? 'dimmed' : '']
        .filter(Boolean)
        .join(' ')}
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
