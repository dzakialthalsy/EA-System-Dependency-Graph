import { Search, Upload, AlertTriangle, X } from 'lucide-react';

const FILTER_CHIPS = [
  { label: 'All',         value: 'all'        },
  { label: 'Healthy',     value: 'healthy'    },
  { label: 'Outdated',    value: 'outdated'   },
  { label: 'Vulnerable',  value: 'vulnerable' },
];

const TYPE_CHIPS = [
  { label: 'All',  value: 'all'  },
  { label: 'Prod', value: 'prod' },
  { label: 'Dev',  value: 'dev'  },
];

const STATUS_COLORS = {
  healthy:    '#3FB950',
  outdated:   '#D29922',
  vulnerable: '#F85149',
};

export default function Toolbar({
  searchQuery, onSearchChange,
  statusFilter, onStatusFilter,
  typeFilter,   onTypeFilter,
  cycleCount,
  onImport,
}) {
  return (
    <header style={{
      height: 52,
      background: '#161B22',
      borderBottom: '1px solid #30363D',
      display: 'flex',
      alignItems: 'center',
      padding: '0 16px',
      gap: 10,
      flexShrink: 0,
      overflow: 'hidden',
    }}>
      {/* Logo mark */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        marginRight: 4,
        flexShrink: 0,
      }}>
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <circle cx="4"  cy="4"  r="2.5" fill="#F0A500" />
          <circle cx="14" cy="4"  r="2.5" fill="#3FB950" />
          <circle cx="9"  cy="14" r="2.5" fill="#58A6FF" />
          <line x1="4"  y1="4"  x2="14" y2="4"  stroke="#30363D" strokeWidth="1.2" />
          <line x1="4"  y1="4"  x2="9"  y2="14" stroke="#30363D" strokeWidth="1.2" />
          <line x1="14" y1="4"  x2="9"  y2="14" stroke="#30363D" strokeWidth="1.2" />
        </svg>
        <span style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 12,
          fontWeight: 600,
          color: '#E6EDF3',
          letterSpacing: '-0.02em',
          whiteSpace: 'nowrap',
        }}>
          dep<span style={{ color: '#F0A500' }}>graph</span>
        </span>
      </div>

      {/* Divider */}
      <div style={{ width: 1, height: 24, background: '#30363D', flexShrink: 0 }} />

      {/* Search */}
      <div style={{
        position: 'relative',
        width: 220,
        flexShrink: 0,
      }}>
        <Search
          size={13}
          style={{
            position: 'absolute', left: 10, top: '50%',
            transform: 'translateY(-50%)',
            color: '#484F58',
            pointerEvents: 'none',
          }}
        />
        <input
          type="text"
          placeholder="Search packages…"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          style={{
            width: '100%',
            height: 30,
            background: '#0D1117',
            border: '1px solid #30363D',
            borderRadius: 6,
            padding: '0 28px 0 30px',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 12,
            color: '#E6EDF3',
            outline: 'none',
            boxSizing: 'border-box',
            transition: 'border-color 0.2s',
          }}
          onFocus={(e) => { e.target.style.borderColor = '#484F58'; }}
          onBlur={(e)  => { e.target.style.borderColor = '#30363D'; }}
        />
        {searchQuery && (
          <button
            onClick={() => onSearchChange('')}
            style={{
              position: 'absolute', right: 8, top: '50%',
              transform: 'translateY(-50%)',
              background: 'none', border: 'none',
              cursor: 'pointer', padding: 0,
              color: '#484F58',
              display: 'flex', alignItems: 'center',
            }}
          >
            <X size={12} />
          </button>
        )}
      </div>

      {/* Status filter */}
      <div style={{ display: 'flex', gap: 4, flexShrink: 0 }}>
        {FILTER_CHIPS.map(({ label, value }) => {
          const active = statusFilter === value;
          const dotColor = STATUS_COLORS[value];
          return (
            <button
              key={value}
              onClick={() => onStatusFilter(value)}
              style={{
                height: 26,
                padding: '0 10px',
                background: active ? 'rgba(240,165,0,0.1)' : 'transparent',
                border: `1px solid ${active ? 'rgba(240,165,0,0.4)' : '#30363D'}`,
                borderRadius: 5,
                color: active ? '#F0A500' : '#8B949E',
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 12,
                fontWeight: active ? 500 : 400,
                cursor: 'pointer',
                transition: 'all 0.18s',
                display: 'flex',
                alignItems: 'center',
                gap: 5,
                whiteSpace: 'nowrap',
              }}
            >
              {dotColor && value !== 'all' && (
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: dotColor, flexShrink: 0 }} />
              )}
              {label}
            </button>
          );
        })}
      </div>

      {/* Divider */}
      <div style={{ width: 1, height: 24, background: '#30363D', flexShrink: 0 }} />

      {/* Type filter */}
      <div style={{ display: 'flex', gap: 4, flexShrink: 0 }}>
        {TYPE_CHIPS.map(({ label, value }) => {
          const active = typeFilter === value;
          return (
            <button
              key={value}
              onClick={() => onTypeFilter(value)}
              style={{
                height: 26,
                padding: '0 10px',
                background: active ? 'rgba(88,166,255,0.08)' : 'transparent',
                border: `1px solid ${active ? 'rgba(88,166,255,0.3)' : '#30363D'}`,
                borderRadius: 5,
                color: active ? '#58A6FF' : '#8B949E',
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 12,
                fontWeight: active ? 500 : 400,
                cursor: 'pointer',
                transition: 'all 0.18s',
                whiteSpace: 'nowrap',
              }}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Spacer */}
      <div style={{ flex: 1 }} />

      {/* Cycle warning */}
      {cycleCount > 0 && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 5,
          padding: '0 10px',
          height: 28,
          background: 'rgba(248,81,73,0.08)',
          border: '1px solid rgba(248,81,73,0.3)',
          borderRadius: 5,
          flexShrink: 0,
        }}>
          <AlertTriangle size={11} color="#F85149" />
          <span style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 11,
            color: '#F85149',
            letterSpacing: '0.02em',
          }}>
            {cycleCount} cycle{cycleCount !== 1 ? 's' : ''}
          </span>
        </div>
      )}

      {/* Import button */}
      <button
        onClick={onImport}
        style={{
          height: 30,
          padding: '0 12px',
          background: 'rgba(240,165,0,0.08)',
          border: '1px solid rgba(240,165,0,0.35)',
          borderRadius: 6,
          color: '#F0A500',
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 12,
          fontWeight: 500,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          flexShrink: 0,
          transition: 'background 0.18s',
          whiteSpace: 'nowrap',
        }}
        onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(240,165,0,0.14)'; }}
        onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(240,165,0,0.08)'; }}
      >
        <Upload size={12} />
        Import
      </button>
    </header>
  );
}
