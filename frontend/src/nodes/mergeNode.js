import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const MergeNode = ({ id }) => {
  const handles = [
    { type: 'target', position: Position.Left, id: `${id}-input-a`, style: { top: '30%' } },
    { type: 'target', position: Position.Left, id: `${id}-input-b`, style: { top: '70%' } },
    { type: 'source', position: Position.Right, id: `${id}-output` },
  ];

  return (
    <BaseNode title="Merge" subtitle="Combine" className="node--merge" handles={handles}>
      <p className="node-description">
        Merges two input streams into a single combined output.
      </p>
    </BaseNode>
  );
};
