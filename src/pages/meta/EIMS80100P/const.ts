import dayjs from 'dayjs';

import { MetaFilterFormType } from '@/pages/meta/EIMS80100P/types';
import { paths } from '@/routes/paths';

import { TBreadcrumb } from '@/types/breadcrumb';
import { IOption, IPlainObject, TFilterCondition } from '@/types/common';
import { ITableViewColumnOption } from '@/types/tableView';

import { convertToFullDate } from './../../../utils/helpers/date';

export const metaListBreadcrumb: TBreadcrumb[] = [
  {
    title: '메타',
    path: paths.meta.index,
  },
];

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

export const metaColumnOptions: ITableViewColumnOption<IPlainObject>[] = [
  {
    field: 'physicalName',
    label: '물리명',
    sortable: true,
  },
  {
    field: 'logicalName',
    label: '논리명',
    sortable: true,
  },
  {
    field: 'fieldType',
    label: '타입',
    sortable: false,
  },
  {
    field: 'length',
    label: '길이',
    sortable: false,
  },
  {
    field: 'decimalSize',
    label: '소수',
    sortable: false,
  },
  {
    field: 'defaultValue',
    label: '기본값',
    sortable: false,
  },
  {
    field: 'comments',
    label: '설명',
    sortable: false,
  },
];

export const filterDefaultValues: MetaFilterFormType = {
  keyword: '',
  searchOption: conditionOptions[0].value,
  fromDate: convertToFullDate(dayjs().subtract(1, 'M')),
  toDate: convertToFullDate(dayjs()),
};

export const metaSearchConditionOptionsDefault: TFilterCondition = {
  key: conditionOptions[0].value,
  value: filterDefaultValues.keyword,
};
