import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const NoteNode = () => {
  const [note, setNote] = useState('Add a note or documentation here...');

  return (
    <BaseNode title="Note" subtitle="Annotation" className="node--note" handles={[]}>
      <div className="node-field">
        <label>Content</label>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          rows={3}
          style={{ resize: 'vertical' }}
        />
      </div>
    </BaseNode>
  );
};
