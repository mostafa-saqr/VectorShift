import { useState, useRef, useEffect, useCallback } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';
import { extractVariables, buildVariableHandles } from './variableUtils';

const MIN_WIDTH = 200;
const MIN_HEIGHT = 100;
const MAX_WIDTH = 420;
const PADDING = 48;

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [dimensions, setDimensions] = useState({ width: MIN_WIDTH, height: MIN_HEIGHT });
  const textareaRef = useRef(null);
  const measureRef = useRef(null);

  const variables = extractVariables(currText);
  const variableHandles = buildVariableHandles(id, variables, Position);

  const handles = [
    ...variableHandles,
    {
      type: 'source',
      position: Position.Right,
      id: `${id}-output`,
    },
  ];

  const resize = useCallback(() => {
    const textarea = textareaRef.current;
    const measure = measureRef.current;
    if (!textarea || !measure) return;

    measure.textContent = currText || ' ';
    const contentWidth = measure.offsetWidth;
    const width = Math.min(Math.max(MIN_WIDTH, contentWidth + PADDING), MAX_WIDTH);

    textarea.style.height = 'auto';
    textarea.style.width = `${width - PADDING}px`;
    const contentHeight = textarea.scrollHeight;

    setDimensions({
      width,
      height: Math.max(MIN_HEIGHT, contentHeight + PADDING),
    });
  }, [currText]);

  useEffect(() => {
    resize();
  }, [currText, resize]);

  return (
    <BaseNode
      title="Text"
      className="node--text"
      handles={handles}
      style={{ width: dimensions.width, minHeight: dimensions.height }}
    >
      <div className="node-field">
        <label>Text</label>
        <textarea
          ref={textareaRef}
          value={currText}
          onChange={(e) => setCurrText(e.target.value)}
          rows={1}
          placeholder="Enter text with {{variables}}"
        />
        <pre
          ref={measureRef}
          aria-hidden="true"
          style={{
            position: 'absolute',
            visibility: 'hidden',
            height: 0,
            overflow: 'hidden',
            whiteSpace: 'pre-wrap',
            wordWrap: 'break-word',
            fontSize: '0.8125rem',
            fontFamily: 'inherit',
            maxWidth: `${MAX_WIDTH - PADDING}px`,
          }}
        />
      </div>
      {variables.length > 0 && (
        <p className="node-description">
          Variables: {variables.map((v) => `{{${v}}}`).join(', ')}
        </p>
      )}
    </BaseNode>
  );
};
