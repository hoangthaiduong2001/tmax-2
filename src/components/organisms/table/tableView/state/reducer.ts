import { formatPageSize } from '@/utils/helpers/format';

import { rowsPerPageOptionsDefault, TableActionName } from '@/constants/table';
import { IPlainObject } from '@/types/common';
import { ActionType } from '@/types/tableReducer';
import { TTableViewState } from '@/types/tableView';

export const tableViewReducer = (
  state: TTableViewState<IPlainObject>,
  action: ActionType
): TTableViewState<IPlainObject> => {
  const { type, payload } = action;

  switch (type) {
    case TableActionName.CHANGE_PAGE: {
      return {
        ...state,
        pageNumber: payload.page + 1,
      };
    }

    case TableActionName.CHANGE_PAGE_SIZE: {
      const newPageSize = rowsPerPageOptionsDefault.includes(payload.pageSize)
        ? payload.pageSize
        : rowsPerPageOptionsDefault[0];
      return {
        ...state,
        pageSize: newPageSize,
        pageNumber: payload.page,
      };
    }

    case TableActionName.CHANGE_SORT_BY: {
      return {
        ...state,
        ...payload,
      };
    }

    case TableActionName.CHANGE_FILTER_SERVER: {
      const { filter, isNotResetPageNumber = false } = payload;

      const newPagination = {
        pageNumber: Number(filter?.pageNumber || state.pageNumber),
        pageSize: formatPageSize(Number(filter?.pageSize || state.pageSize)),
      };

      return {
        ...state,
        queryParams: {
          ...filter,
        },
        ...(!isNotResetPageNumber ? { pageNumber: 1 } : newPagination),
      };
    }

    case TableActionName.RESET_PAGE_AND_RELOAD: {
      return {
        ...state,
        pageNumber: 1,
      };
    }

    case TableActionName.CHANGE_SELECTED_ROWS: {
      return {
        ...state,
        selectedRows: payload?.length ? payload : [],
      };
    }

    default:
      return state;
  }
};
