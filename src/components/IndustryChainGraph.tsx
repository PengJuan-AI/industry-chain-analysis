import type { ChainNode } from '../types';
import ChainNodeCard from './ChainNodeCard';

type IndustryChainGraphProps = {
  nodes: ChainNode[];
  selectedNodeId: string | null;
  onSelectNode: (nodeId: string) => void;
};

export default function IndustryChainGraph({
  nodes,
  selectedNodeId,
  onSelectNode
}: IndustryChainGraphProps) {
  const columnCount = Math.max(nodes.length, 1);

  return (
    <section className="graph-panel" aria-label="AI硬件产业链流向图">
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
      <div
        className="chain-node-row"
        style={{
          gridTemplateColumns: `repeat(${columnCount}, minmax(138px, 1fr))`,
          minWidth: `${columnCount * 160}px`
        }}
      >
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
    </section>
  );
}
