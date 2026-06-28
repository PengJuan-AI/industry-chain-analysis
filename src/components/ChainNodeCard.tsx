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
  const nameId = `${node.id}-name`;
  const descriptionId = `${node.id}-description`;
  const countId = `${node.id}-count`;

  return (
    <button
      type="button"
      className={['chain-node-card', isSelected ? 'selected' : '', isDimmed ? 'dimmed' : '']
        .filter(Boolean)
        .join(' ')}
      onClick={() => onSelect(node.id)}
      aria-pressed={isSelected}
      aria-labelledby={nameId}
      aria-describedby={`${descriptionId} ${countId}`}
    >
      <span id={nameId} className="node-name">
        {node.name}
      </span>
      <span id={descriptionId} className="node-description">
        {node.description}
      </span>
      <span id={countId} className="node-count">
        {node.stockCodes.length} 只股票
      </span>
    </button>
  );
}
