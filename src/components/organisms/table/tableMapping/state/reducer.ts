import { TableActionName } from '@/constants/table';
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
        pageNumber: payload.page,
      };
    }
    case TableActionName.CHANGE_PAGE_SIZE: {
      return {
        ...state,
        pageSize: payload.pageSize,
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
      return {
        ...state,
        condition: {
          ...payload,
        },
        pageNumber: 0,
      };
    }
    case TableActionName.RESET_PAGE_AND_RELOAD: {
      return {
        ...state,
        pageNumber: 0,
      };
    }

    case TableActionName.CHANGE_SELECTED_ROWS: {
      return {
        ...state,
        selectedRows: payload,
      };
    }

    default:
      return state;
  }
};
