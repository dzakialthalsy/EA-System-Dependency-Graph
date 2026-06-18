import { X, ArrowRight, Package, Scale, HardDrive } from 'lucide-react';

const STATUS_META = {
  healthy:    { color: '#3FB950', bg: 'rgba(63,185,80,0.08)',   border: 'rgba(63,185,80,0.25)',   label: 'Healthy'    },
  outdated:   { color: '#D29922', bg: 'rgba(210,153,34,0.08)',  border: 'rgba(210,153,34,0.25)',  label: 'Outdated'   },
  vulnerable: { color: '#F85149', bg: 'rgba(248,81,73,0.08)',   border: 'rgba(248,81,73,0.25)',   label: 'Vulnerable' },
};

const TYPE_META = {
  root: { color: '#F0A500', bg: 'rgba(240,165,0,0.1)',   border: 'rgba(240,165,0,0.3)'   },
  prod: { color: '#58A6FF', bg: 'rgba(88,166,255,0.1)',  border: 'rgba(88,166,255,0.3)'  },
  dev:  { color: '#8B949E', bg: 'rgba(139,148,158,0.1)', border: 'rgba(139,148,158,0.3)' },
  peer: { color: '#BC8CEA', bg: 'rgba(188,140,234,0.1)', border: 'rgba(188,140,234,0.3)' },
};

function SectionTitle({ children }) {
  return (
    <div style={{
      fontSize: 10,
      fontFamily: "'JetBrains Mono', monospace",
      color: '#484F58',
      letterSpacing: '0.12em',
      textTransform: 'uppercase',
      marginBottom: 8,
      paddingBottom: 6,
      borderBottom: '1px solid #21262D',
    }}>
      {children}
    </div>
  );
}

function InfoRow({ icon: Icon, label, value }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
      <Icon size={12} color="#484F58" style={{ flexShrink: 0 }} />
      <span style={{ fontSize: 12, fontFamily: "'DM Sans', sans-serif", color: '#8B949E', flexShrink: 0, minWidth: 56 }}>
        {label}
      </span>
      <span style={{
        fontSize: 12,
        fontFamily: "'JetBrains Mono', monospace",
        color: '#C9D1D9',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
      }}>
        {value || '—'}
      </span>
    </div>
  );
}

export default function DetailPanel({ pkg, allDeps, allPackages, onClose, onNavigate }) {
  if (!pkg) return null;

  const statusMeta = STATUS_META[pkg.status] ?? STATUS_META.healthy;
  const typeMeta   = TYPE_META[pkg.type]     ?? TYPE_META.prod;

  // Direct dependencies of this package
  const directDeps = allDeps
    .filter(({ from }) => from === pkg.id)
    .map(({ to, depType }) => ({ id: to, pkg: allPackages[to], depType }))
    .filter(({ pkg: p }) => !!p);

  // Packages that depend on this package
  const dependents = allDeps
    .filter(({ to }) => to === pkg.id)
    .map(({ from, depType }) => ({ id: from, pkg: allPackages[from], depType }))
    .filter(({ pkg: p }) => !!p);

  return (
    <aside style={{
      width: 300,
      flexShrink: 0,
      background: '#161B22',
      borderLeft: '1px solid #30363D',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
      animation: 'slideIn 0.22s ease',
    }}>
      <style>{`
        @keyframes slideIn {
          from { transform: translateX(100%); opacity: 0; }
          to   { transform: translateX(0);    opacity: 1; }
        }
      `}</style>

      {/* Header */}
      <div style={{
        padding: '14px 14px 12px',
        borderBottom: '1px solid #21262D',
        flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 10 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{
              fontSize: 15,
              fontFamily: "'JetBrains Mono', monospace",
              fontWeight: 600,
              color: '#E6EDF3',
              letterSpacing: '-0.02em',
              marginBottom: 2,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}>
              {pkg.name}
            </div>
            <div style={{
              fontSize: 11,
              fontFamily: "'JetBrains Mono', monospace",
              color: '#484F58',
              letterSpacing: '-0.01em',
            }}>
              v{pkg.version}
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: '1px solid #30363D',
              borderRadius: 5,
              color: '#484F58',
              cursor: 'pointer',
              padding: 5,
              display: 'flex',
              alignItems: 'center',
              flexShrink: 0,
              marginLeft: 8,
              transition: 'color 0.18s, border-color 0.18s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.color = '#8B949E'; e.currentTarget.style.borderColor = '#484F58'; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = '#484F58'; e.currentTarget.style.borderColor = '#30363D'; }}
          >
            <X size={13} />
          </button>
        </div>

        {/* Status + Type badges */}
        <div style={{ display: 'flex', gap: 6 }}>
          <span style={{
            fontSize: 10,
            fontFamily: "'JetBrains Mono', monospace",
            color: statusMeta.color,
            background: statusMeta.bg,
            border: `1px solid ${statusMeta.border}`,
            borderRadius: 4,
            padding: '2px 7px',
            letterSpacing: '0.05em',
          }}>
            {statusMeta.label}
          </span>
          <span style={{
            fontSize: 10,
            fontFamily: "'JetBrains Mono', monospace",
            color: typeMeta.color,
            background: typeMeta.bg,
            border: `1px solid ${typeMeta.border}`,
            borderRadius: 4,
            padding: '2px 7px',
            letterSpacing: '0.05em',
          }}>
            {pkg.type}
          </span>
        </div>
      </div>

      {/* Scrollable body */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '14px',
        display: 'flex',
        flexDirection: 'column',
        gap: 18,
      }}>

        {/* Description */}
        {pkg.description && (
          <p style={{
            margin: 0,
            fontSize: 12.5,
            fontFamily: "'DM Sans', sans-serif",
            color: '#8B949E',
            lineHeight: 1.55,
          }}>
            {pkg.description}
          </p>
        )}

        {/* Package info */}
        <div>
          <SectionTitle>Package Info</SectionTitle>
          <InfoRow icon={HardDrive} label="Size"    value={pkg.size}    />
          <InfoRow icon={Scale}     label="License" value={pkg.license} />
          <InfoRow icon={Package}   label="Deps"    value={`${directDeps.length} direct`} />
        </div>

        {/* Dependencies */}
        {directDeps.length > 0 && (
          <div>
            <SectionTitle>Dependencies ({directDeps.length})</SectionTitle>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              {directDeps.map(({ id, pkg: dep, depType }) => (
                <DepRow key={id} id={id} pkg={dep} depType={depType} onNavigate={onNavigate} direction="dep" />
              ))}
            </div>
          </div>
        )}

        {/* Dependents */}
        {dependents.length > 0 && (
          <div>
            <SectionTitle>Used By ({dependents.length})</SectionTitle>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              {dependents.map(({ id, pkg: dep, depType }) => (
                <DepRow key={id} id={id} pkg={dep} depType={depType} onNavigate={onNavigate} direction="dependent" />
              ))}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}

function DepRow({ id, pkg, depType, onNavigate, direction }) {
  if (!pkg) return null;

  const statusColor = {
    healthy: '#3FB950', outdated: '#D29922', vulnerable: '#F85149',
  }[pkg.status] ?? '#3FB950';

  return (
    <button
      onClick={() => onNavigate?.(id)}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 7,
        padding: '6px 8px',
        background: 'transparent',
        border: '1px solid #21262D',
        borderRadius: 5,
        cursor: 'pointer',
        textAlign: 'left',
        width: '100%',
        transition: 'background 0.18s, border-color 0.18s',
      }}
      onMouseEnter={(e) => { e.currentTarget.style.background = '#1C2128'; e.currentTarget.style.borderColor = '#30363D'; }}
      onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = '#21262D'; }}
    >
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: statusColor, flexShrink: 0 }} />
      <span style={{
        flex: 1,
        fontSize: 11.5,
        fontFamily: "'JetBrains Mono', monospace",
        color: '#C9D1D9',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
        letterSpacing: '-0.01em',
      }}>
        {pkg.name}
      </span>
      <span style={{
        fontSize: 10,
        fontFamily: "'JetBrains Mono', monospace",
        color: '#484F58',
        flexShrink: 0,
      }}>
        {pkg.version}
      </span>
      <ArrowRight size={10} color="#484F58" style={{ flexShrink: 0 }} />
    </button>
  );
}
