import { useReducer } from 'react';

import { tableViewReducer } from '@/components/organisms/table/tableMapping/state/reducer';

import { rowsPerPageDefault, rowsPerPageOptionsDefault } from '@/constants/table';
import { IPlainObject } from '@/types/common';
import { ActionType, ISortInfo } from '@/types/tableReducer';
import { ITableFilter, TTableViewState } from '@/types/tableView';

type UseTableProps<SearchType extends IPlainObject = IPlainObject> = {
  sortDefault: ISortInfo;
  isUsePagination?: boolean;
  filterDefault?: SearchType;
};

type IUseTableResult<TRowDataType extends IPlainObject, SearchType extends IPlainObject = IPlainObject> = {
  dispatch: (type: ActionType) => void;
  filter: ITableFilter<SearchType>;
  selectedRows: TRowDataType[];
};

const initValue: TTableViewState<IPlainObject> = {
  pageNumber: 0,
  pageSize: rowsPerPageDefault,
  selectedRows: [],
  sortBy: { direction: 'asc', field: '' },
  queryParams: {},
  totalCount: 0,
};

const useTableView = <TRowDataType extends IPlainObject, SearchType extends IPlainObject = IPlainObject>({
  sortDefault,
  filterDefault,
}: UseTableProps<SearchType>): IUseTableResult<TRowDataType, SearchType> => {
  const [tableState, dispatch] = useReducer(tableViewReducer, {
    ...initValue,
    sortBy: sortDefault,
    condition: filterDefault,
  });

  return {
    dispatch,
    filter: {
      condition: tableState.condition as SearchType,
      paginationOptions: {
        rowsPerPageOptions: rowsPerPageOptionsDefault,
        totalCount: 0,
        pageSize: tableState.pageSize,
        pageNumber: tableState.pageNumber,
      },
      sortBy: tableState.sortBy,
    },
    selectedRows: tableState.selectedRows as TRowDataType[],
  };
};

export default useTableView;
