import { memo } from 'react';
import { getBezierPath, BaseEdge, EdgeLabelRenderer } from '@xyflow/react';

function DependencyEdge({
  id,
  sourceX, sourceY, targetX, targetY,
  sourcePosition, targetPosition,
  data = {},
}) {
  const { depType, isHighlighted, isCycleEdge, isDimmed } = data;

  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX, sourceY, sourcePosition,
    targetX, targetY, targetPosition,
  });

  let stroke      = '#30363D';
  let strokeWidth = 1;
  let opacity     = 0.55;

  if (isCycleEdge) {
    stroke      = '#F85149';
    strokeWidth = 1.5;
    opacity     = 0.85;
  } else if (isHighlighted) {
    stroke      = '#F0A500';
    strokeWidth = 2;
    opacity     = 1;
  }

  if (isDimmed) opacity = 0.07;

  const strokeDasharray = depType === 'dev' ? '5 4' : depType === 'peer' ? '2 3' : undefined;

  const markerColor = encodeURIComponent(stroke);

  return (
    <>
      {/* Invisible wider hit area */}
      <path
        d={edgePath}
        fill="none"
        stroke="transparent"
        strokeWidth={12}
        style={{ cursor: 'default' }}
      />

      <BaseEdge
        id={id}
        path={edgePath}
        style={{
          stroke,
          strokeWidth,
          strokeDasharray,
          opacity,
          transition: 'opacity 0.22s ease, stroke 0.22s ease, stroke-width 0.22s ease',
        }}
        markerEnd={`url(#arrow-${id})`}
      />

      {/* Custom arrowhead matching edge color */}
      <defs>
        <marker
          id={`arrow-${id}`}
          markerWidth="8"
          markerHeight="8"
          refX="6"
          refY="3"
          orient="auto"
          markerUnits="strokeWidth"
        >
          <path
            d="M0,0 L0,6 L8,3 z"
            fill={stroke}
            opacity={opacity}
          />
        </marker>
      </defs>

      {/* "peer" label on peer dependency edges */}
      {depType === 'peer' && isHighlighted && (
        <EdgeLabelRenderer>
          <div
            style={{
              position: 'absolute',
              transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
              pointerEvents: 'none',
              fontSize: 9,
              fontFamily: "'JetBrains Mono', monospace",
              color: '#BC8CEA',
              background: 'rgba(188,140,234,0.12)',
              border: '1px solid rgba(188,140,234,0.3)',
              borderRadius: 3,
              padding: '1px 5px',
              letterSpacing: '0.06em',
              opacity: opacity,
            }}
          >
            peer
          </div>
        </EdgeLabelRenderer>
      )}
    </>
  );
}

export default memo(DependencyEdge);
