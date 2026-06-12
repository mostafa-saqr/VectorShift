import { DraggableNode } from './draggableNode';

const NODE_PALETTE = [
  { type: 'customInput', label: 'Input', variant: 'input' },
  { type: 'llm', label: 'LLM', variant: 'llm' },
  { type: 'customOutput', label: 'Output', variant: 'output' },
  { type: 'text', label: 'Text', variant: 'text' },
  { type: 'filter', label: 'Filter', variant: 'filter' },
  { type: 'condition', label: 'Condition', variant: 'condition' },
  { type: 'merge', label: 'Merge', variant: 'merge' },
  { type: 'api', label: 'API', variant: 'api' },
  { type: 'note', label: 'Note', variant: 'note' },
];

export const PipelineToolbar = () => {
  return (
    <div className="toolbar">
      <div className="toolbar-label">Nodes — drag to canvas</div>
      <div className="toolbar-nodes">
        {NODE_PALETTE.map(({ type, label, variant }) => (
          <DraggableNode key={type} type={type} label={label} variant={variant} />
        ))}
      </div>
    </div>
  );
};
