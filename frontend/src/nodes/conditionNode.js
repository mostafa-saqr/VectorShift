import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const ConditionNode = ({ id }) => {
  const [operator, setOperator] = useState('==');
  const [compareValue, setCompareValue] = useState('');

  const handles = [
    { type: 'target', position: Position.Left, id: `${id}-input` },
    { type: 'source', position: Position.Right, id: `${id}-true`, style: { top: '35%' } },
    { type: 'source', position: Position.Right, id: `${id}-false`, style: { top: '65%' } },
  ];

  return (
    <BaseNode title="Condition" subtitle="Branch" className="node--condition" handles={handles}>
      <div className="node-field">
        <label>Operator</label>
        <select value={operator} onChange={(e) => setOperator(e.target.value)}>
          <option value="==">Equals</option>
          <option value="!=">Not equals</option>
          <option value=">">Greater than</option>
          <option value="<">Less than</option>
        </select>
      </div>
      <div className="node-field">
        <label>Compare to</label>
        <input
          type="text"
          value={compareValue}
          onChange={(e) => setCompareValue(e.target.value)}
          placeholder="Value"
        />
      </div>
      <p className="node-description">True (top) / False (bottom) outputs</p>
    </BaseNode>
  );
};
