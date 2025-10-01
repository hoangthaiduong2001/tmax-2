import { SearchMetaDataType } from '@/components/organisms/modals/EIMS30101M/type';

import { IOption, IPlainObject, TFilterCondition } from '@/types/common';
import { ITableViewColumnOption } from '@/types/tableView';

export enum SearchOptionEnum {
  ALL = 'ALL',
  PHYSICAL_NAME = 'PHYSICAL_NAME',
  LOGICAL_NAME = 'LOGICAL_NAME',
}

export const conditionOptions: IOption[] = [
  {
    label: '전체',
    value: SearchOptionEnum.ALL,
  },
  {
    label: '물리명',
    value: SearchOptionEnum.PHYSICAL_NAME,
  },
  {
    label: '논리명',
    value: SearchOptionEnum.LOGICAL_NAME,
  },
];

export const searchMetaDataColumnOptions: ITableViewColumnOption<IPlainObject>[] = [
  {
    field: 'physicalName',
    label: '물리명',
    sortable: true,
    width: 80,
  },
  {
    field: 'logicalName',
    label: '논리명',
    sortable: true,
    width: 80,
  },
  {
    field: 'fieldType',
    label: '타입',
    sortable: false,
    width: 80,
  },
  {
    field: 'length',
    label: '길이',
    sortable: false,
    width: 80,
  },
  {
    field: 'defaultValue',
    label: '소수',
    sortable: false,
    width: 100,
  },
  {
    field: 'default',
    label: '기본값',
    sortable: false,
    width: 80,
  },
];

export const filterDefaultValues: SearchMetaDataType = {
  keyword: '',
  searchOption: '',
};

export const searchMetaFormConditionDefaultValue: TFilterCondition = {
  key: SearchOptionEnum.ALL,
  value: filterDefaultValues.keyword,
};
