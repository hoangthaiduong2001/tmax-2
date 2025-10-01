import { TableActionName } from '@/constants/table';
import { DropdownOptionType, IPlainObject } from '@/types/common';

export type ColumnFilterType = {
  [checkedName: string]: {
    checked: boolean;
    field: string;
  };
};

interface IFilterBase {
  type: 'filter' | 'button' | 'dropdown' | 'textInput' | 'radio';
  className?: string;
  useDivider?: boolean;
}

interface IActionDropdown extends IFilterBase {
  type: 'dropdown';
  options?: DropdownOptionType[];
  isTriggerFetchData?: boolean;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  component?: any;
  name: string;
}

interface IFilterClient extends IFilterBase {
  type: 'filter';
  defaultValue: string;
  options: DropdownOptionType[];
  isAlwaysOpenFilter?: boolean;
  isChangeOnEnter?: boolean;
}

interface IButtonAction extends IFilterBase {
  type: 'button';
  checkDisabled?: () => boolean;
  config?: IPlainObject;
  renderAs?: () => JSX.Element;
}
interface ITextFieldAction extends IFilterBase {
  type: 'textInput';
  handleClick: (event?: React.MouseEvent<HTMLButtonElement>) => void;
  handleChangeValue?: (value: string) => void;
  config?: IPlainObject;
}

interface IRadioAction extends IFilterBase {
  type: 'radio';
  options: DropdownOptionType[];
  name: string;
  defaultValue: string;
}

export type TActionElement = IFilterClient | IActionDropdown | IButtonAction | ITextFieldAction | IRadioAction;

export type IActionConfig = {
  primaryActions?: TActionElement[];
  advanceActions?: TActionElement[];
};

export type TDirection = 'asc' | 'desc';

export interface ISortInfo {
  field: string;
  direction: TDirection;
}

type TPageChangeAction = {
  type: TableActionName.CHANGE_PAGE;
  payload: { page: number };
};

type TPageSizeChangeAction = {
  type: TableActionName.CHANGE_PAGE_SIZE;
  payload: { pageSize: number; page: number };
};

type TSortByChangeAction = {
  type: TableActionName.CHANGE_SORT_BY;
  payload: { sortBy: ISortInfo };
};

type TFilterChangeAction = {
  type: TableActionName.CHANGE_FILTER_SERVER;
  payload: { filter: TFilterForm; isNotResetPageNumber?: boolean };
};

type TColumnFilterChangeAction = {
  type: TableActionName.CHANGE_COLUMN_FILTER;
  payload: ColumnFilterType;
};

type TResetPageAndReloadAction = {
  type: TableActionName.RESET_PAGE_AND_RELOAD;
  payload: null;
};

type TSelectedRowsChangeAction = {
  type: TableActionName.CHANGE_SELECTED_ROWS;
  payload: IPlainObject[];
};

export type ActionType =
  | TPageChangeAction
  | TPageSizeChangeAction
  | TSortByChangeAction
  | TFilterChangeAction
  | TColumnFilterChangeAction
  | TResetPageAndReloadAction
  | TSelectedRowsChangeAction;

export type TDispatchFunction = {
  (dispatch: ActionType): void;
};

type TFilterField = string | number | boolean | Array<unknown> | Record<string, unknown> | unknown;

export type TFilterForm = {
  [fieldName: string]: TFilterField;
};

// export type TSearchServerConfigOption = {
//   label: string;
//   fieldName: string;
//   value?: string;
//   type?: FilterTypes;
//   options?: {
//     label: string;
//     value: string;
//   }[];
// };

// export type TSearchServerConfig = {
//   fieldOptions: TSearchServerConfigOption[];
// };

// export type TSearchServerFieldValue = {
//   fieldName: string;
//   value: string;
//   label: string;
// };

// export type TSearchCachedCondition = {
//   name: string;
//   conditions: TSearchServerFieldValue[];
// };

// export type TSearchCachedFromPath = {
//   path: string;
//   conditions: TSearchCachedCondition[];
// };
