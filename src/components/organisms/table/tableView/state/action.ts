import { TableActionName } from '@/constants/table';
import { IPlainObject } from '@/types/common';
import { ColumnFilterType, ISortInfo, TDispatchFunction, TFilterForm } from '@/types/tableReducer';

export const TableViewActions = {
  changePage:
    (dispatch: TDispatchFunction) =>
    (page: number): void => {
      return dispatch({ type: TableActionName.CHANGE_PAGE, payload: { page } });
    },

  changePageSize:
    (dispatch: TDispatchFunction) =>
    (pageSize: number): void => {
      return dispatch({ type: TableActionName.CHANGE_PAGE_SIZE, payload: { pageSize, page: 1 } });
    },

  changeSort:
    (dispatch: TDispatchFunction) =>
    (sortBy: ISortInfo): void => {
      return dispatch({ type: TableActionName.CHANGE_SORT_BY, payload: { sortBy } });
    },

  changeFilterServer:
    (dispatch: TDispatchFunction) =>
    (filter: TFilterForm, isNotResetPageNumber?: boolean): void => {
      return dispatch({ type: TableActionName.CHANGE_FILTER_SERVER, payload: { filter, isNotResetPageNumber } });
    },

  resetCurrentPageAndRefresh: (dispatch: TDispatchFunction) => (): void => {
    return dispatch({ type: TableActionName.RESET_PAGE_AND_RELOAD, payload: null });
  },

  changeColumnFilter:
    (dispatch: TDispatchFunction) =>
    (filter: ColumnFilterType): void => {
      return dispatch({ type: TableActionName.CHANGE_COLUMN_FILTER, payload: filter });
    },

  changeSelectedRows:
    (dispatch: TDispatchFunction) =>
    (rows: IPlainObject[]): void => {
      return dispatch({ type: TableActionName.CHANGE_SELECTED_ROWS, payload: rows });
    },
};
