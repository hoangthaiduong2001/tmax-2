import { useCallback, useState } from 'react';
import { addEdge, Edge, MarkerType, Node, OnConnect, OnSelectionChangeParams } from 'reactflow';

import { position } from '@/components/molecules/mappingZone/constant';
import {
  TCustomNodeProps,
  TUseMappingDataProps,
  TUseMappingDataResult,
} from '@/components/molecules/mappingZone/types';

import { IPlainObject } from '@/types/common';

const useMappingData = <LeftDataType extends IPlainObject, RightDataType extends IPlainObject>({
  dataLeft, //data for left table
  dataRight, //data for right table
  rtl = false,
  singleMapping,
  mappingKey,
}: TUseMappingDataProps<LeftDataType, RightDataType>): TUseMappingDataResult => {
  const [nodes, setNodes] = useState<Node[]>([
    ...dataLeft.map((data, idx) => ({
      id: `lNode-${data?.[mappingKey as string] || idx}`,
      position: { x: 0, y: position.y * idx },
      data: { type: rtl ? 'target' : 'source', isConnectable: true } as TCustomNodeProps,
      type: 'customNode',
    })),
    ...dataRight.map((data, idx) => ({
      id: `rNode-${data?.[mappingKey as string] || idx}`,
      type: 'customNode',
      position: { x: position.x, y: position.y * idx },
      data: { type: rtl ? 'source' : 'target', isRightNode: true, isConnectable: true } as TCustomNodeProps,
    })),
  ]);

  const [edges, setEdges] = useState<Edge[]>([]);
  const [selected, onSelectionChange] = useState<OnSelectionChangeParams>();

  const onConnect: OnConnect = useCallback((connection) => {
    setNodes((prevNodes) =>
      prevNodes.map((node) =>
        node.id === connection.source || node.id === connection.target
          ? { ...node, data: { ...node.data, connected: true, isConnectable: !singleMapping } }
          : node
      )
    );
    setEdges((eds) =>
      addEdge(
        {
          ...connection,
          markerEnd: {
            type: MarkerType.ArrowClosed,
            width: 7,
            height: 7,
          },
          style: {
            strokeWidth: 1.5,
          },
        },
        eds
      )
    );
  }, []);

  const autoMapping = useCallback(() => {
    const counts = nodes.reduce(
      (c, { id: key, data }) => (
        (c[key.slice(6)] = !data.connected ? (c[key.slice(6)] || 0) + 1 : c[key.slice(6)] || 0), c
      ),
      {}
    );

    setNodes((prevNodes) =>
      prevNodes.map((node) =>
        counts[node.id.slice(6)] === 2
          ? { ...node, data: { ...node.data, connected: true, isConnectable: !singleMapping } }
          : node
      )
    ); // update node

    setEdges((eds) => [
      ...eds,
      ...Object.keys(counts).reduce<Edge[]>(
        (prev, curr) => (
          counts?.[curr] === 2
            ? prev.push({
                id: `reactflow__edge-lNode-${curr}-rNode-${curr}`,
                source: rtl ? `rNode-${curr}` : `lNode-${curr}`,
                target: rtl ? `lNode-${curr}` : `rNode-${curr}`,
                markerEnd: {
                  type: MarkerType.ArrowClosed,
                  width: 7,
                  height: 7,
                },
                style: {
                  strokeWidth: 1.5,
                },
              })
            : prev,
          prev
        ),
        []
      ),
    ]); // add new edge
  }, [nodes, edges]);

  const onReset = () => {
    setNodes((prevNodes) =>
      prevNodes.map((node) => ({ ...node, data: { ...node.data, connected: false, isConnectable: true } }))
    ); // reset node to default value

    setEdges([]); // clear all edge data
  };

  return {
    state: {
      edges,
      nodes,
      selectedEdge: selected?.edges || [],
    },
    action: {
      onConnect,
      onAutoMapping: autoMapping,
      onReset,
      onSelectionChange,
    },
    setState: { setEdges, setNodes },
  };
};

export default useMappingData;
