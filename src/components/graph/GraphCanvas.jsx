import { useCallback, useEffect } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  BackgroundVariant,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import PackageNode    from './PackageNode';
import DependencyEdge from './DependencyEdge';

const NODE_TYPES = { packageNode: PackageNode };
const EDGE_TYPES = { dependencyEdge: DependencyEdge };

const FIT_VIEW_OPTIONS = { padding: 0.18, duration: 600 };

export default function GraphCanvas({ nodes: propNodes, edges: propEdges, onNodeSelect, onDeselect }) {
  const [nodes, setNodes, onNodesChange] = useNodesState(propNodes ?? []);
  const [edges, setEdges, onEdgesChange] = useEdgesState(propEdges ?? []);

  // Sync while preserving user-dragged positions
  useEffect(() => {
    setNodes((prev) => {
      const posMap = {};
      prev.forEach((n) => { posMap[n.id] = n.position; });
      return (propNodes ?? []).map((n) => ({
        ...n,
        position: posMap[n.id] ?? n.position,
      }));
    });
  }, [propNodes, setNodes]);

  useEffect(() => {
    setEdges(propEdges ?? []);
  }, [propEdges, setEdges]);

  const onNodeClick   = useCallback((_, node) => onNodeSelect?.(node.id), [onNodeSelect]);
  const onPaneClick   = useCallback(() => onDeselect?.(), [onDeselect]);

  return (
    <div style={{ width: '100%', height: '100%' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        nodeTypes={NODE_TYPES}
        edgeTypes={EDGE_TYPES}
        fitView
        fitViewOptions={FIT_VIEW_OPTIONS}
        minZoom={0.08}
        maxZoom={3}
        attributionPosition="bottom-right"
        style={{ background: '#0D1117' }}
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={28}
          size={1.1}
          color="#21262D"
        />

        <Controls
          position="bottom-left"
          style={{
            background: '#161B22',
            border: '1px solid #30363D',
            borderRadius: 7,
            overflow: 'hidden',
            boxShadow: '0 4px 12px rgba(0,0,0,0.4)',
          }}
        />

        <MiniMap
          position="bottom-right"
          nodeColor={(node) => {
            const s = node.data?.status;
            if (s === 'vulnerable') return '#F85149';
            if (s === 'outdated')   return '#D29922';
            if (node.data?.type === 'root') return '#F0A500';
            return '#3FB950';
          }}
          maskColor="rgba(13,17,23,0.75)"
          style={{
            background: '#161B22',
            border: '1px solid #30363D',
            borderRadius: 7,
            overflow: 'hidden',
          }}
          nodeBorderRadius={3}
        />
      </ReactFlow>
    </div>
  );
}
