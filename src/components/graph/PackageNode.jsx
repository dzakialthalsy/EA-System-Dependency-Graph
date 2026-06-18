import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { NODE_WIDTH, NODE_HEIGHT } from '../../hooks/useGraphData';

const STATUS_META = {
  healthy:    { color: '#3FB950', label: 'healthy',    dot: '●' },
  outdated:   { color: '#D29922', label: 'outdated',   dot: '⚠' },
  vulnerable: { color: '#F85149', label: 'vulnerable', dot: '✕' },
};

const TYPE_META = {
  root: { bg: 'rgba(240,165,0,0.12)',   text: '#F0A500', border: 'rgba(240,165,0,0.35)'   },
  prod: { bg: 'rgba(88,166,255,0.10)',  text: '#58A6FF', border: 'rgba(88,166,255,0.30)'  },
  dev:  { bg: 'rgba(139,148,158,0.10)', text: '#8B949E', border: 'rgba(139,148,158,0.30)' },
  peer: { bg: 'rgba(188,140,234,0.10)', text: '#BC8CEA', border: 'rgba(188,140,234,0.30)' },
};

const HANDLE_STYLE = {
  width: 8,
  height: 8,
  background: '#21262D',
  border: '1.5px solid #484F58',
  borderRadius: 4,
};

function PackageNode({ data }) {
  const {
    name, version, type = 'prod', status = 'healthy',
    isSelected, isCycle, isDimmed,
  } = data;

  const statusMeta = STATUS_META[status] ?? STATUS_META.healthy;
  const typeMeta   = TYPE_META[type]   ?? TYPE_META.prod;

  const borderLeftColor = isCycle
    ? '#F85149'
    : isSelected
      ? '#F0A500'
      : statusMeta.color;

  const boxShadow = isSelected
    ? '0 0 0 1.5px rgba(240,165,0,0.4), 0 0 20px rgba(240,165,0,0.12)'
    : isCycle
      ? '0 0 0 1.5px rgba(248,81,73,0.35), 0 0 14px rgba(248,81,73,0.10)'
      : '0 2px 6px rgba(0,0,0,0.45)';

  const outerBorderColor = isSelected
    ? 'rgba(240,165,0,0.6)'
    : isCycle
      ? 'rgba(248,81,73,0.45)'
      : '#30363D';

  const opacity = isDimmed ? 0.18 : 1;

  // Truncate long scoped package names
  const displayName = name.length > 26
    ? name.replace('@', '').slice(0, 23) + '…'
    : name;

  return (
    <div
      style={{
        width: NODE_WIDTH,
        height: NODE_HEIGHT,
        background: '#161B22',
        border: `1px solid ${outerBorderColor}`,
        borderLeft: `3px solid ${borderLeftColor}`,
        borderRadius: 7,
        padding: '10px 12px 10px 11px',
        opacity,
        transition: 'opacity 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease',
        boxShadow,
        cursor: 'pointer',
        userSelect: 'none',
        position: 'relative',
        overflow: 'hidden',
        boxSizing: 'border-box',
      }}
    >
      <Handle type="target" position={Position.Top}    style={{ ...HANDLE_STYLE, top: -4 }} />
      <Handle type="source" position={Position.Bottom} style={{ ...HANDLE_STYLE, bottom: -4 }} />

      {/* Cycle badge */}
      {isCycle && (
        <div style={{
          position: 'absolute', top: 6, right: 40,
          fontSize: 9, fontFamily: "'JetBrains Mono', monospace",
          color: '#F85149',
          background: 'rgba(248,81,73,0.12)',
          border: '1px solid rgba(248,81,73,0.35)',
          borderRadius: 3,
          padding: '1px 4px',
          letterSpacing: '0.06em',
          lineHeight: 1.5,
        }}>
          ↺ cycle
        </div>
      )}

      {/* Type badge */}
      <div style={{
        position: 'absolute', top: 9, right: 10,
        fontSize: 9,
        fontFamily: "'JetBrains Mono', monospace",
        color: typeMeta.text,
        background: typeMeta.bg,
        border: `1px solid ${typeMeta.border}`,
        borderRadius: 3,
        padding: '1px 5px',
        letterSpacing: '0.06em',
        lineHeight: 1.5,
      }}>
        {type}
      </div>

      {/* Package name */}
      <div style={{
        fontSize: 13,
        fontFamily: "'JetBrains Mono', monospace",
        fontWeight: 500,
        color: isDimmed ? '#484F58' : '#E6EDF3',
        marginBottom: 5,
        paddingRight: 52,
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
        lineHeight: 1.3,
        transition: 'color 0.22s ease',
        letterSpacing: '-0.01em',
      }}>
        {displayName}
      </div>

      {/* Version + Status row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{
          fontSize: 11,
          fontFamily: "'JetBrains Mono', monospace",
          color: isDimmed ? '#2D333B' : '#484F58',
          letterSpacing: '-0.01em',
        }}>
          v{version}
        </span>

        <span style={{
          fontSize: 10,
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 500,
          color: isDimmed ? '#2D333B' : statusMeta.color,
          letterSpacing: '0.02em',
          display: 'flex',
          alignItems: 'center',
          gap: 3,
        }}>
          <span style={{ fontSize: 8 }}>{statusMeta.dot}</span>
          {statusMeta.label}
        </span>
      </div>

      {/* Subtle accent stripe at top for selected state */}
      {isSelected && (
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0,
          height: 1,
          background: 'linear-gradient(90deg, rgba(240,165,0,0.6) 0%, transparent 100%)',
        }} />
      )}
    </div>
  );
}

export default memo(PackageNode);
