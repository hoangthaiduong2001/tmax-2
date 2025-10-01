import { Edge, HandleType, Node, OnConnect, OnSelectionChangeParams } from 'reactflow';

import { IPlainObject } from '@/types/common';

export type TCustomNodeProps = {
  id?: string;
  type?: HandleType;
  connected?: boolean;
  ltr?: boolean;
  isRightNode?: boolean;
  isConnectable?: boolean;
};

export type TUseMappingDataProps<L extends IPlainObject, R extends IPlainObject> = {
  dataLeft: L[];
  dataRight: R[];
  rtl?: boolean;
  singleMapping?: boolean;
  mappingKey: string;
};

export type TUseMappingDataResult = {
  state: { nodes: Node[]; edges: Edge[]; selectedEdge: Edge[] };
  action: {
    onConnect: OnConnect;
    onAutoMapping: () => void;
    onReset: () => void;
    onSelectionChange: (data: OnSelectionChangeParams) => void;
  };
  setState: {
    setNodes: (data: Node[]) => void;
    setEdges: (data: Edge[]) => void;
  };
};

export type TMappingZoneProps = {
  nodes: Node[];
  edges: Edge[];
  selectedEdge: Edge[];
  setNodes: (data: Node[]) => void;
  setEdges: (data: Edge[]) => void;
  onConnect: OnConnect;
  onSelectionChange: (data: OnSelectionChangeParams) => void;
};
