import { useReducer } from 'react';

import { tableViewReducer } from '@/components/organisms/table/tableView/state/reducer';

import { UserPageQuerySortTypeEnum } from '@/apis/generated/data-contracts';
import { removeProperties } from '@/utils/helpers/format';

import { rowsPerPageDefault, rowsPerPageOptionsDefault } from '@/constants/table';
import { IPlainObject } from '@/types/common';
import { ActionType, ISortInfo } from '@/types/tableReducer';
import { ITableConfig, TTableViewState } from '@/types/tableView';

type IInputProperties = {
  pageNumber?: number | string;
  pageSize?: number | string;
  sortKey?: string;
  sortType?: string;
};

type IOutputProperties = {
  pageNumber: number;
  pageSize: number;
  sortKey?: string;
};

type TFilterDefault<TQueryParam> = Pick<TQueryParam, keyof TQueryParam> &
  Pick<IInputProperties, keyof IInputProperties>;

type TFilterResult<TQueryParam> = Pick<TQueryParam, keyof TQueryParam> &
  Pick<IOutputProperties, keyof IOutputProperties>;

type UseTableProps<TQueryParam = void> = {
  sortDefault?: ISortInfo;
  filterDefault?: TFilterDefault<TQueryParam>;
  totalCount?: number;
};

export type IUseTableResult<TRowDataType extends IPlainObject, TQueryParam> = {
  dispatch: (type: ActionType) => void;
  selectedRows: TRowDataType[];
  tableConfig: ITableConfig;
  queryParams: TQueryParam;
};

const initValue: TTableViewState<IPlainObject> = {
  pageNumber: 1,
  pageSize: rowsPerPageDefault,
  selectedRows: [],
  sortBy: { direction: 'asc', field: '' },
  queryParams: {},
  totalCount: 0,
};

const useTableView = <TRowDataType extends IPlainObject, TQueryParam = void>({
  sortDefault = {
    direction: 'asc',
    field: '',
  },
  filterDefault,
  totalCount = 0,
}: UseTableProps<TQueryParam>): IUseTableResult<
  TRowDataType,
  TQueryParam extends void ? IOutputProperties : TFilterResult<TQueryParam>
> => {
  const newQueryParam = removeProperties(filterDefault as IPlainObject, [
    'pageNumber',
    'pageSize',
    'sortKey',
    'sortType',
  ]);

  const { pageNumber: initPageNumber, pageSize: initPageSize } = (filterDefault || {}) as TQueryParam & {
    pageNumber?: number;
    pageSize?: number;
    sortKey?: string;
  };

  const [tableState, dispatch] = useReducer(tableViewReducer, {
    ...initValue,
    ...(initPageNumber !== undefined ? { pageNumber: +initPageNumber } : {}),
    ...(initPageSize !== undefined ? { pageSize: +initPageSize } : {}),
    sortBy: sortDefault,
    queryParams: newQueryParam || {},
    totalCount,
  });

  const { pageNumber, pageSize, selectedRows, sortBy, queryParams } = tableState;
  const { direction, field } = sortBy;

  const tableConfigResult = {
    rowsPerPageOptions: rowsPerPageOptionsDefault,
    currentPage: pageNumber - 1,
    rowsPerPage: pageSize,
    totalCount,
    sortBy,
  };

  const queryParamsResult = {
    ...queryParams,
    pageNumber,
    ...(pageSize ? { pageSize } : {}),
    ...(field
      ? {
          sortKey: field,
        }
      : {}),
    ...(direction !== undefined
      ? { sortType: (direction === 'asc' ? UserPageQuerySortTypeEnum.ASC : UserPageQuerySortTypeEnum.DESC) as string }
      : {}),
  } as TQueryParam extends void ? IOutputProperties : TFilterResult<TQueryParam>;

  return {
    dispatch,
    selectedRows: selectedRows as TRowDataType[],
    tableConfig: tableConfigResult,
    queryParams: queryParamsResult,
  };
};

export default useTableView;
