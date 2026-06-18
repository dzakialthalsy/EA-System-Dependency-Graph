import { useMemo } from 'react';

/**
 * DFS-based cycle detection on a directed graph.
 * Returns { cycles: string[][], cycleNodeIds: Set<string> }
 */
export function useCycleDetect(packages, dependencies) {
  return useMemo(() => {
    // Build adjacency list
    const adj = {};
    Object.keys(packages).forEach((id) => { adj[id] = []; });
    dependencies.forEach(({ from, to }) => {
      if (adj[from] && packages[to]) {
        adj[from].push(to);
      }
    });

    const visited = new Set();
    const recStack = new Set();
    const cycles = [];
    const cycleNodeIds = new Set();
    let path = [];

    function dfs(node) {
      visited.add(node);
      recStack.add(node);
      path.push(node);

      for (const neighbour of (adj[node] || [])) {
        if (!visited.has(neighbour)) {
          dfs(neighbour);
        } else if (recStack.has(neighbour)) {
          // Extract the cycle path from neighbour back to neighbour
          const cycleStart = path.indexOf(neighbour);
          if (cycleStart !== -1) {
            const cycle = path.slice(cycleStart);
            // Avoid duplicate cycles (same set of nodes)
            const sorted = [...cycle].sort().join(',');
            const alreadyFound = cycles.some((c) => [...c].sort().join(',') === sorted);
            if (!alreadyFound) {
              cycles.push(cycle);
              cycle.forEach((id) => cycleNodeIds.add(id));
            }
          }
        }
      }

      path.pop();
      recStack.delete(node);
    }

    Object.keys(packages).forEach((id) => {
      if (!visited.has(id)) {
        path = [];
        dfs(id);
      }
    });

    return { cycles, cycleNodeIds };
  }, [packages, dependencies]);
}
