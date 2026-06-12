import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const FilterNode = ({ id }) => {
  const [filterType, setFilterType] = useState('contains');
  const [filterValue, setFilterValue] = useState('');

  const handles = [
    { type: 'target', position: Position.Left, id: `${id}-input` },
    { type: 'source', position: Position.Right, id: `${id}-output` },
  ];

  return (
    <BaseNode title="Filter" subtitle="Data" className="node--filter" handles={handles}>
      <div className="node-field">
        <label>Condition</label>
        <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
          <option value="contains">Contains</option>
          <option value="equals">Equals</option>
          <option value="startsWith">Starts with</option>
        </select>
      </div>
      <div className="node-field">
        <label>Value</label>
        <input
          type="text"
          value={filterValue}
          onChange={(e) => setFilterValue(e.target.value)}
          placeholder="Filter value"
        />
      </div>
    </BaseNode>
  );
};
