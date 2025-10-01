import '@/components/organisms/modals/EIMS30104M/types';

import { allDropdownOptions } from '@/constants/common';
import { IOption, IPlainObject } from '@/types/common';
import { ITableViewColumnOption } from '@/types/tableView';

export const headerMessageOptions: IOption<string>[] = [
  { ...allDropdownOptions },
  { value: 'name', label: '공통헤더 메시지명' },
  { value: 'messageId', label: '공통헤더 메시지ID' },
  { value: 'creator', label: '작성자' },
];

export const totalOptionValue = allDropdownOptions.value;

export const headerMessageInitialValues = {
  interfaceType: totalOptionValue,
  select: headerMessageOptions[0].value,
  field: '',
};

export const headerMessageColumnsConfig: ITableViewColumnOption<IPlainObject>[] = [
  {
    field: 'interfaceType',
    label: '유형',
    type: 'text',
    sortable: true,
    width: 50,
  },
  {
    field: 'externalAgencyCodeName',
    label: '대외기관명',
    type: 'text',
    sortable: true,
    width: 100,
  },
  {
    field: 'messageId',
    label: '공통헤더 메시지ID',
    type: 'text',
    sortable: true,
    width: 125,
  },
  {
    field: 'name',
    label: '공통헤더 메시지명',
    type: 'text',
    sortable: true,
    width: 125,
  },
  {
    field: 'creator',
    label: '작성자',
    type: 'text',
    sortable: true,
    valueRenderAs(rowData) {
      return rowData.creator?.name;
    },
    width: 70,
  },
];

export const headerMessageDetailColumnsConfig: ITableViewColumnOption<IPlainObject>[] = [
  {
    field: 'level',
    label: '레벨',
    type: 'text',
    width: 50,
  },
  {
    field: 'physicalName',
    label: '물리명',
    type: 'text',
  },
  {
    field: 'logicalName',
    label: '논리명',
    type: 'text',
  },
  {
    field: 'fieldType',
    label: '타입',
    type: 'text',
  },
  {
    field: 'length',
    label: '길이',
    type: 'text',
  },
  {
    field: 'decimalSize',
    label: '소수',
    type: 'text',
  },
  {
    field: 'defaultValue',
    label: '기본값',
    type: 'text',
  },
];
