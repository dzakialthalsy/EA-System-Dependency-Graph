import { GitBranch, AlertCircle, AlertTriangle, CheckCircle2, Repeat2 } from 'lucide-react';

function Stat({ icon: Icon, color, value, label }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: 5,
    }}>
      <Icon size={11} color={color} />
      <span style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 11,
        color: color,
        fontWeight: 500,
      }}>
        {value}
      </span>
      <span style={{
        fontFamily: "'DM Sans', sans-serif",
        fontSize: 11,
        color: '#484F58',
      }}>
        {label}
      </span>
    </div>
  );
}

function Divider() {
  return <div style={{ width: 1, height: 14, background: '#21262D' }} />;
}

export default function StatusBar({ stats, cycleCount, selectedPkg }) {
  return (
    <footer style={{
      height: 32,
      background: '#0D1117',
      borderTop: '1px solid #21262D',
      display: 'flex',
      alignItems: 'center',
      padding: '0 16px',
      gap: 12,
      flexShrink: 0,
      overflow: 'hidden',
    }}>
      {/* Total */}
      <Stat icon={GitBranch} color="#8B949E" value={stats.total}      label="packages" />
      <Divider />
      <Stat icon={CheckCircle2} color="#3FB950" value={stats.healthy}    label="healthy"   />
      <Stat icon={AlertTriangle} color="#D29922" value={stats.outdated}   label="outdated"  />
      <Stat icon={AlertCircle}   color="#F85149" value={stats.vulnerable} label="vulnerable"/>

      {cycleCount > 0 && (
        <>
          <Divider />
          <Stat icon={Repeat2} color="#F85149" value={cycleCount} label={`cycle${cycleCount !== 1 ? 's' : ''} detected`} />
        </>
      )}

      <Divider />

      <span style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 11,
        color: '#30363D',
      }}>
        {stats.edges} edges
      </span>

      {/* Spacer */}
      <div style={{ flex: 1 }} />

      {/* Selected package hint */}
      {selectedPkg ? (
        <span style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 11,
          color: '#484F58',
        }}>
          <span style={{ color: '#F0A500' }}>{selectedPkg.name}</span>
          {' '}selected — click canvas to deselect
        </span>
      ) : (
        <span style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 11,
          color: '#2D333B',
        }}>
          click a node to inspect · drag to rearrange
        </span>
      )}
    </footer>
  );
}
