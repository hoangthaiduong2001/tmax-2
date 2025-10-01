import { Control, FieldErrors, UseFormGetValues, UseFormSetValue } from 'react-hook-form';

import { DropdownOptionType, IPlainObject } from '@/types/common';

type TColumn = 'text' | 'input' | 'dropdown' | 'number';

interface IColumnOption<TRowDataType extends IPlainObject> {
  field: string;
  label?: string;
  type?: TColumn;
  width?: number;
  valueRenderAs?: (rowData: number) => React.ReactNode;
  headerHelperMessage?: string;
  customBodyCellStyles?: React.CSSProperties;
  hiddenTooltip?: boolean;
  isSticky?: boolean;
}

interface ITableColumnDropdown<TRowDataType extends IPlainObject> extends IColumnOption<TRowDataType> {
  type: 'dropdown';
  optionData: DropdownOptionType[];
  defaultValue?: string | boolean;
  placeholderOption?: DropdownOptionType;
  isCapitalize?: boolean;
}

interface ITableColumnInput<TRowDataType extends IPlainObject> extends IColumnOption<TRowDataType> {
  type?: 'input';
  defaultValue?: string;
  placeholder?: string;
  startAdornment?: React.ReactNode;
  endAdornment?: React.ReactNode;
  disabled?: boolean;
  maxLength?: number;
}

interface ITableColumnOther<TRowDataType extends IPlainObject> extends IColumnOption<TRowDataType> {
  type?: 'text';
  isHaveReadOnly?: boolean;
}

export type TTableFormColumn<TRowDataType extends IPlainObject> =
  | ITableColumnOther<TRowDataType>
  | ITableColumnDropdown<TRowDataType>
  | ITableColumnInput<TRowDataType>;

export interface ITableForm<
  TRowDataType extends IPlainObject,
  TFieldErrors extends FieldErrors<{
    [key: string]: IPlainObject[];
  }>
> {
  isSingleSelect?: boolean;
  isLoading?: boolean;
  hasSelectRows?: boolean;
  tableName: string;
  maxHeight?: number;
  showOrderNumber?: boolean;
  columnOptions: TTableFormColumn<TRowDataType>[];
  fieldArrayControlName?: string;
  orderColumnTitle?: string;
  handleOpenIncludeCollapse?: (rowIndex: number, levelFieldName: string) => void;

  useTableProps: {
    rowData: TRowDataType[];
    selectedList?: number[];
    handleCheckAll?: (checked: boolean) => void;
    handleCheckRow?: ({ rowIndex = 0, checked }: { rowIndex?: number; checked: boolean }) => void;
    levelFieldName?: string;
    rootLevel?: number;
    formErrors: TFieldErrors;
    control: Control<any>;
    getValues?: UseFormGetValues<any>;
    setValue?: UseFormSetValue<any>;
  };
}

export type TTableFormUIProps<
  TRowDataType extends IPlainObject,
  TFieldErrors extends FieldErrors<{
    [key: string]: IPlainObject[];
  }>
> = Pick<
  ITableForm<TRowDataType, TFieldErrors>,
  | 'columnOptions'
  | 'hasSelectRows'
  | 'isSingleSelect'
  | 'isLoading'
  | 'tableName'
  | 'maxHeight'
  | 'showOrderNumber'
  | 'fieldArrayControlName'
  | 'handleOpenIncludeCollapse'
> & {
  onClickCheckAll?: (checked: boolean) => void;
  onClickCheckRow?: ({ rowIndex, checked }: { rowIndex?: number; checked: boolean }) => void;
  selectedRows: number[];
  levelFieldName?: string;
  rootLevel?: number;
  rows: TRowDataType[];
  orderColumnTitle?: string;
  formErrors: TFieldErrors;
  control: Control<any>;
  getValues?: UseFormGetValues<any>;
  setValue?: UseFormSetValue<any>;
};
