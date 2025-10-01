import { MappingMappingRuleTypeEnum } from '@/apis/generated/data-contracts';

import { IPlainObject } from '@/types/common';

export type TEdge = {
  source: string;
  target: string;
  hidden?: string;
  line: LeaderLine | null;
  isTempLine?: boolean;
};

export type THandleActions = {
  addEdge: (data: Omit<TEdge, 'line'>) => void;
  resetEdges: (data?: Omit<TEdge, 'line'>[]) => void;
  deleteEdge: (data: TEdge | string | number, isTarget?: boolean) => void;
  autoMapping: () => void;
  repaintEdges: () => void;
  clearEdgesLine: () => void;
};

export type TUseEdgesResult = {
  edges: TEdge[];
  nodeConnectedList: string[];
  actions: THandleActions;
  mappingRuleType?: MappingMappingRuleTypeEnum;
};

export type TUseEdgesProps<TData extends IPlainObject> = {
  initialEdges?: Omit<TEdge, 'line'>[];
  reverse?: boolean;
  sources: TData[];
  targets: TData[];
  key: string;
  fieldAutoMapping: string;
  mappingRuleType?: MappingMappingRuleTypeEnum;
  levelField?: string;
};

export type THandleNode = {
  position?: 'left' | 'right';
  isTarget?: boolean;
  isShow?: boolean;
  id: string;
  addEdge: (data: Omit<TEdge, 'line'>) => void;
  nodeConnectedList?: string[];
  rtl?: boolean;
  visible?: boolean;
  zIndex?: number;
};
