import { Handle } from 'reactflow';

export const BaseNode = ({
  title,
  subtitle,
  children,
  handles = [],
  className = '',
  style = {},
}) => {
  return (
    <div className={`node ${className}`} style={style}>
      {handles.map((handle) => (
        <Handle
          key={handle.id}
          type={handle.type}
          position={handle.position}
          id={handle.id}
          style={handle.style}
        />
      ))}
      <div className="node-header">
        <span className="node-title">{title}</span>
        {subtitle && <span className="node-subtitle">{subtitle}</span>}
      </div>
      <div className="node-body">{children}</div>
    </div>
  );
};
