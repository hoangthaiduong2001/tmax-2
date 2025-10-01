import { useEffect } from 'react';
import ReactFlow from 'reactflow';

import { Box } from '@mui/material';

import CustomNode from '@/components/molecules/mappingZone/CustomNode';
import { TMappingZoneProps } from '@/components/molecules/mappingZone/types';

const nodeTypes = { customNode: CustomNode };
const proOptions = { hideAttribution: true };

const MappingZone = ({
  nodes,
  edges,
  selectedEdge,
  setNodes,
  setEdges,
  onConnect,
  onSelectionChange,
}: TMappingZoneProps) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Delete' && selectedEdge) {
        if (selectedEdge.length) {
          const edge = selectedEdge[0];

          setNodes(
            nodes.map((node) =>
              node.id === edge.source || node.id === edge.target
                ? { ...node, data: { ...node.data, connected: false, isConnectable: true } }
                : node
            )
          );

          setEdges(edges.filter((e) => e.id !== edge.id));
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedEdge]);

  return (
    <Box
      marginTop="42px"
      width="208px"
      paddingX="10px"
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        onSelectionChange={onSelectionChange}
        panOnDrag={false}
        zoomOnScroll={false}
        zoomOnPinch={false}
        zoomOnDoubleClick={false}
        autoPanOnConnect={false}
        nodesDraggable={false}
        proOptions={proOptions}
        translate="no"
        onlyRenderVisibleElements
      />
    </Box>
  );
};

export default MappingZone;
