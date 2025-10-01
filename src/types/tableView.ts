import { ReactNode } from 'react';

import { SxProps } from '@mui/material';

import { TEdge, THandleActions } from '@/components/organisms/table/tableMapping/types';

import { IPlainObject } from '@/types/common';
import { ActionType, IActionConfig, ISortInfo } from '@/types/tableReducer';

export type TColumn = 'text' | 'number';

export interface IPaginationConfig {
  rowsPerPageOptions: number[];
  totalCount: number;
  pageSize: number;
  pageNumber: number;
}

export interface ITableConfig {
  rowsPerPageOptions: number[];
  totalCount: number;
  rowsPerPage: number;
  currentPage: number;
  sortBy: ISortInfo;
}

export interface ITableFilter<SearchType extends IPlainObject = IPlainObject> {
  paginationOptions: IPaginationConfig;
  sortBy: ISortInfo;
  condition?: SearchType;
}

export interface ITableViewColumnOption<TRowDataType extends IPlainObject = IPlainObject> {
  field: string;
  label?: string;
  type?: TColumn;
  width?: number;
  valueRenderAs?: (rowData: TRowDataType) => React.ReactNode;
  sortable?: boolean;
  headerHelperMessage?: string;
  stopClickEvent?: boolean;
  customBodyCellStyles?: React.CSSProperties;
  hiddenTooltip?: boolean;
  isSticky?: boolean;
}

export interface ITableView<TRowDataType extends IPlainObject> {
  handleChangeSearchParams?: (data: IPlainObject) => void;
  columnOptions: ITableViewColumnOption<TRowDataType>[];
  rows: TRowDataType[];
  isSingleSelect?: boolean; //
  onRowSelect?: (selectedRows: TRowDataType[]) => void; //
  onRowClick?: (row: TRowDataType, event?: React.MouseEvent) => void; //
  isLoading?: boolean;
  selectedRows?: TRowDataType[]; //
  dispatch?: (type: ActionType) => void; //
  primaryKey: string | number; //
  hiddenTooltip?: boolean;
  hasSelectRows?: boolean; //
  showOrderNumber?: boolean;
  tableName: string;
  useClickedToSelect?: boolean; //
  minHeight?: number;
  maxHeight?: number;
  totalCountTitle?: string; //
  levelFieldName?: string;
  actions?: IActionConfig; //
  rootLevel?: number;
  totalCountHelperMessage?: string; //
  tableConfig?: ITableConfig;
  showPaging?: boolean;
  isShowTableTitle?: boolean;
  tableEmptyText?: ReactNode;
  onSort?: (sortBy: ISortInfo) => void;
}

export type TTableMappingUIProps<TRowDataType extends IPlainObject> = Pick<
  ITableView<TRowDataType>,
  | 'rows'
  | 'columnOptions'
  | 'isLoading'
  | 'primaryKey'
  | 'showOrderNumber'
  | 'tableName'
  | 'maxHeight'
  | 'levelFieldName'
  | 'rootLevel'
> & {
  isLeftTable?: boolean;
  addEdge: (data: Omit<TEdge, 'line'>) => void;
  deleteEdge: (data: TEdge | string | number, isTarget?: boolean) => void;
  nodeConnectedList?: string[];
  edges: TEdge[];
  isTarget?: boolean;
  mappingKey?: string;
  handleOpenIncludeCollapse: (rowIndex: number) => void;
  repaintEdges?: () => void;
  clearEdgesLine?: () => void;
};

export type TMappingTablesViewProps<TRowDataType extends IPlainObject> = {
  sourcesConfig: Omit<
    TTableMappingUIProps<TRowDataType>,
    'addEdge' | 'edges' | 'deleteEdge' | 'handleOpenIncludeCollapse'
  >;
  targetsConfig: Omit<
    TTableMappingUIProps<TRowDataType>,
    'addEdge' | 'edges' | 'deleteEdge' | 'handleOpenIncludeCollapse'
  >;
  edgeActions: THandleActions;
  edges?: TEdge[];
  nodeConnectedList?: string[];
  reverse?: boolean;
  leftTile?: string;
  rightTile?: string;
  leftTileSx?: SxProps;
  rightTileSx?: SxProps;
  levelFieldName?: string;
  mappingKey?: string;
};

export type TTableViewUIProps<TRowDataType extends IPlainObject> = Pick<
  ITableView<TRowDataType>,
  | 'hasSelectRows'
  | 'rows'
  | 'selectedRows'
  | 'columnOptions'
  | 'onRowClick'
  | 'isSingleSelect'
  | 'isLoading'
  | 'primaryKey'
  | 'hiddenTooltip'
  | 'showOrderNumber'
  | 'tableName'
  | 'useClickedToSelect'
  | 'minHeight'
  | 'maxHeight'
  | 'levelFieldName'
  | 'dispatch'
  | 'rootLevel'
  | 'tableEmptyText'
> & {
  onSortChange?: (sort: ISortInfo) => void;
  onClickCheckAll: (checked: boolean) => void;
  onClickCheckRow: ({ row, checked }: { row?: TRowDataType; checked: boolean }) => void;
  sortOptions?: ISortInfo; //
  currentStartOrder: number;
  handleOpenIncludeCollapse: (rowIndex: number) => void;
};

export type TTableViewState<TRowDataType extends IPlainObject> = {
  pageNumber: number;
  pageSize: number;
  [key: string]: unknown;
  sortBy: ISortInfo;
  selectedRows: TRowDataType[];
  queryParams: IPlainObject;
  totalCount: number;
};
