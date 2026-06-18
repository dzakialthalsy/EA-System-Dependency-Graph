import { useMemo } from 'react';
import dagre from '@dagrejs/dagre';

export const NODE_WIDTH = 244;
export const NODE_HEIGHT = 74;

/** Run dagre layout once — memoised on packages + deps */
function buildLayout(packages, dependencies) {
  const g = new dagre.graphlib.Graph();
  g.setDefaultEdgeLabel(() => ({}));
  g.setGraph({
    rankdir: 'TB',
    nodesep: 72,
    ranksep: 96,
    marginx: 48,
    marginy: 48,
  });

  Object.keys(packages).forEach((id) => {
    g.setNode(id, { width: NODE_WIDTH, height: NODE_HEIGHT });
  });

  // Deduplicate edges for layout (dagre doesn't need multiple edges)
  const edgeSet = new Set();
  dependencies.forEach(({ from, to }) => {
    const key = `${from}||${to}`;
    if (packages[from] && packages[to] && !edgeSet.has(key)) {
      edgeSet.add(key);
      g.setEdge(from, to);
    }
  });

  dagre.layout(g);

  const positions = {};
  Object.keys(packages).forEach((id) => {
    const node = g.node(id);
    if (node) {
      positions[id] = {
        x: node.x - NODE_WIDTH / 2,
        y: node.y - NODE_HEIGHT / 2,
      };
    } else {
      positions[id] = { x: 0, y: 0 };
    }
  });

  return positions;
}

/**
 * Derives React Flow nodes + edges from raw graph data.
 * Memoises the layout separately from the visual overlays so
 * filter/selection changes don't re-run dagre.
 */
export function useGraphData({
  packages,
  dependencies,
  selectedId,
  searchQuery,
  statusFilter,
  typeFilter,
  cycleNodeIds,
}) {
  // ── Layout (only re-runs when data changes) ──────────────────────────
  const positions = useMemo(
    () => buildLayout(packages, dependencies),
    [packages, dependencies],
  );

  // ── Directly connected nodes for the selected node ──────────────────
  const connectedIds = useMemo(() => {
    if (!selectedId) return new Set();
    const s = new Set();
    dependencies.forEach(({ from, to }) => {
      if (from === selectedId) s.add(to);
      if (to === selectedId) s.add(from);
    });
    return s;
  }, [selectedId, dependencies]);

  // ── React Flow nodes ─────────────────────────────────────────────────
  const nodes = useMemo(() => {
    return Object.values(packages).map((pkg) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch = !q || pkg.name.toLowerCase().includes(q) || pkg.id.toLowerCase().includes(q);
      const matchesStatus = statusFilter === 'all' || pkg.status === statusFilter;
      const matchesType =
        typeFilter === 'all' ||
        pkg.type === typeFilter ||
        (typeFilter === 'prod' && pkg.type === 'root');

      const isVisible = matchesSearch && matchesStatus && matchesType;
      const isSelected = pkg.id === selectedId;
      const isConnected = connectedIds.has(pkg.id);
      const isCycle = cycleNodeIds.has(pkg.id);

      // Dim when: filtered out, OR there's a selection and this node isn't involved
      const isDimmed = !isVisible || (!!selectedId && !isSelected && !isConnected);

      return {
        id: pkg.id,
        type: 'packageNode',
        position: positions[pkg.id] || { x: 0, y: 0 },
        width: NODE_WIDTH,
        height: NODE_HEIGHT,
        data: {
          ...pkg,
          isSelected,
          isConnected,
          isCycle,
          isDimmed,
        },
        selectable: true,
        draggable: true,
      };
    });
  }, [packages, positions, selectedId, connectedIds, searchQuery, statusFilter, typeFilter, cycleNodeIds]);

  // ── React Flow edges ─────────────────────────────────────────────────
  const edges = useMemo(() => {
    const seen = new Set();
    return dependencies
      .filter(({ from, to }) => packages[from] && packages[to])
      .filter(({ from, to }) => {
        const key = `${from}->${to}`;
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      })
      .map(({ from, to, depType }) => {
        const isHighlighted = !!selectedId && (from === selectedId || to === selectedId);
        const isCycleEdge = cycleNodeIds.has(from) && cycleNodeIds.has(to);
        const isDimmed = !!selectedId && !isHighlighted;

        return {
          id: `${from}->${to}`,
          source: from,
          target: to,
          type: 'dependencyEdge',
          animated: isHighlighted && !isCycleEdge,
          data: { depType, isHighlighted, isCycleEdge, isDimmed },
        };
      });
  }, [packages, dependencies, selectedId, cycleNodeIds]);

  // ── Stats ─────────────────────────────────────────────────────────────
  const stats = useMemo(() => {
    const all = Object.values(packages);
    return {
      total: all.length,
      healthy: all.filter((p) => p.status === 'healthy').length,
      outdated: all.filter((p) => p.status === 'outdated').length,
      vulnerable: all.filter((p) => p.status === 'vulnerable').length,
      edges: dependencies.length,
    };
  }, [packages, dependencies]);

  return { nodes, edges, stats };
}
