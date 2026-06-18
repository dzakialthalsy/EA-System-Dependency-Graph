import { useState, useCallback } from 'react';
import { ReactFlowProvider } from '@xyflow/react';

import { packages as mockPackages, dependencies as mockDeps } from './data/mockGraph';
import { parseLockFileJSON } from './utils/parseLockFile';
import { useCycleDetect }    from './hooks/useCycleDetect';
import { useGraphData }      from './hooks/useGraphData';

import GraphCanvas  from './components/graph/GraphCanvas';
import Toolbar      from './components/Toolbar';
import DetailPanel  from './components/panels/DetailPanel';
import ImportModal  from './components/panels/ImportModal';
import StatusBar    from './components/StatusBar';

export default function App() {
  // ── Data state ────────────────────────────────────────────────────────
  const [packages,     setPackages]     = useState(mockPackages);
  const [dependencies, setDependencies] = useState(mockDeps);

  // ── UI state ──────────────────────────────────────────────────────────
  const [selectedId,    setSelectedId]    = useState(null);
  const [searchQuery,   setSearchQuery]   = useState('');
  const [statusFilter,  setStatusFilter]  = useState('all');
  const [typeFilter,    setTypeFilter]    = useState('all');
  const [showImport,    setShowImport]    = useState(false);
  const [importError,   setImportError]   = useState(null);

  // ── Derived ───────────────────────────────────────────────────────────
  const { cycles, cycleNodeIds } = useCycleDetect(packages, dependencies);

  const { nodes, edges, stats } = useGraphData({
    packages,
    dependencies,
    selectedId,
    searchQuery,
    statusFilter,
    typeFilter,
    cycleNodeIds,
  });

  // ── Handlers ──────────────────────────────────────────────────────────
  const handleNodeSelect = useCallback((id) => {
    setSelectedId((prev) => (prev === id ? null : id));
  }, []);

  const handleDeselect = useCallback(() => setSelectedId(null), []);

  const handleNavigate = useCallback((id) => {
    setSelectedId(id);
  }, []);

  const handleImport = useCallback((content) => {
    try {
      setImportError(null);
      const { packages: newPkgs, dependencies: newDeps } = parseLockFileJSON(content);
      setPackages(newPkgs);
      setDependencies(newDeps);
      setSelectedId(null);
      setShowImport(false);
    } catch (err) {
      setImportError(err.message);
    }
  }, []);

  const handleLoadSample = useCallback(() => {
    setPackages(mockPackages);
    setDependencies(mockDeps);
    setSelectedId(null);
  }, []);

  const selectedPkg = selectedId ? packages[selectedId] : null;

  return (
    <ReactFlowProvider>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        width: '100vw',
        background: '#0D1117',
        overflow: 'hidden',
      }}>
        {/* ── Top bar ─────────────────────────────────────────────────── */}
        <Toolbar
          searchQuery={searchQuery}    onSearchChange={setSearchQuery}
          statusFilter={statusFilter}  onStatusFilter={setStatusFilter}
          typeFilter={typeFilter}      onTypeFilter={setTypeFilter}
          cycleCount={cycles.length}
          onImport={() => setShowImport(true)}
        />

        {/* ── Main area ───────────────────────────────────────────────── */}
        <div style={{ flex: 1, display: 'flex', overflow: 'hidden', position: 'relative' }}>
          {/* Graph canvas */}
          <div style={{ flex: 1, overflow: 'hidden' }}>
            <GraphCanvas
              nodes={nodes}
              edges={edges}
              onNodeSelect={handleNodeSelect}
              onDeselect={handleDeselect}
            />
          </div>

          {/* Detail panel (slide-in) */}
          {selectedPkg && (
            <DetailPanel
              pkg={selectedPkg}
              allDeps={dependencies}
              allPackages={packages}
              onClose={handleDeselect}
              onNavigate={handleNavigate}
            />
          )}
        </div>

        {/* ── Status bar ──────────────────────────────────────────────── */}
        <StatusBar
          stats={stats}
          cycleCount={cycles.length}
          selectedPkg={selectedPkg}
        />

        {/* ── Import modal ────────────────────────────────────────────── */}
        {showImport && (
          <ImportModal
            onImport={handleImport}
            onClose={() => { setShowImport(false); setImportError(null); }}
            onLoadSample={handleLoadSample}
            error={importError}
          />
        )}
      </div>
    </ReactFlowProvider>
  );
}
