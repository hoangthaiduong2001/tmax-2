import {
  Control,
  FieldErrors,
  Path,
  UseFieldArrayReturn,
  UseFormGetValues,
  UseFormReturn,
  UseFormSetValue,
} from 'react-hook-form';

import { MessageFieldMetaCheckRequestDto } from '@/apis/generated/data-contracts';

import { IPlainObject } from '@/types/common';

export type UseTableFormActionResponse<TRowData extends IPlainObject, TTableUseForm extends IPlainObject> = {
  action: {
    handleUpLevel: () => void;
    handleDownLevel: () => void;
    handleCreate: () => void;
    handleDelete: () => void;
    handleIncreaseOrder: () => void;
    handleDecreaseOrder: () => void;
    handleAutoFillByPhysicalNames: () => void;
    handleCheckMetaField: () => void;
    handleOpenIncludeCollapse: (rowIndex: number, levelFieldName: string) => void;
  };
  useTableProps: {
    rowData: TRowData[];
    selectedList: number[];
    handleCheckAll: (checked: boolean) => void;
    handleCheckRow: ({ rowIndex, checked }: { rowIndex?: number; checked: boolean }) => void;
    levelFieldName?: string;
    rootLevel?: number;
    formErrors: FieldErrors<TTableUseForm>;
    control: Control<TTableUseForm>;
    getValues: UseFormGetValues<TTableUseForm>;
    setValue: UseFormSetValue<TTableUseForm>;
  };
};

export interface TUseTableFormActionProps<TRowData, TTableUseForm extends IPlainObject = { formData: TRowData[] }> {
  rootTreeLevel?: number;
  fieldType?: string;
  selectedAppendList?: TRowData[];
  levelFieldName?: string;
  initValue?: TRowData;
  useFieldMethod: UseFieldArrayReturn<TTableUseForm>;
  tableUseForm: UseFormReturn<TTableUseForm>;
  fieldArrayControlPath?: Path<TTableUseForm>;
  isClearSelectOnChangeDataLength?: boolean;
  selectedIncludedMessageFields?: {
    messageFieldData: TRowData[];
    index: number;
    key: string;
    includeInfo: {
      resourceId?: number;
      messageId?: string;
      name?: string;
    };
  };
  triggerMetaCheck?: () => void;
}

export type TSafeUseTableProps<TRowData extends IPlainObject, TTableUseForm extends IPlainObject> = {
  rowData: TRowData[];
  selectedList: number[];
  handleCheckAll: (checked: boolean) => void;
  handleCheckRow: ({ rowIndex, checked }: { rowIndex?: number; checked: boolean }) => void;
  levelFieldName?: string;
  rootLevel?: number;
  formErrors: FieldErrors<TTableUseForm>;
  control: Control<TTableUseForm>;
};

export type TSafeUseTableActionProps = {
  handleUpLevel: () => void;
  handleDownLevel: () => void;
  handleCreate: () => void;
  handleDelete: () => void;
  handleIncreaseOrder: () => void;
  handleDecreaseOrder: () => void;
  handleAutoFillByPhysicalNames: () => void;
  handleCheckMetaField: () => void;
};

export type TDataWithFieldTypeInclude = {
  data: MessageFieldMetaCheckRequestDto[];
  serverSequence: { [key: string]: number };
};
