import dayjs from 'dayjs';

import { MIN_DATE, nameIdUserSearchOptions } from '@/constants/common';
import { IPlainObject, TMessageInquiry } from '@/types/common';
import { ITableViewColumnOption } from '@/types/tableView';

export const messageFilterDefaultValues: TMessageInquiry = {
  all: nameIdUserSearchOptions[0].value,
  fromDate: MIN_DATE,
  toDate: dayjs().format('YYYY-MM-DD'),
};

export const messageDetailTableColumnsConfig: ITableViewColumnOption<IPlainObject>[] = [
  {
    field: 'level',
    label: '레벨',
    type: 'number',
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

export const messageListTableColumnsConfig: ITableViewColumnOption<IPlainObject>[] = [
  {
    field: 'messageId',
    label: '메시지ID	',
    type: 'text',
    sortable: true,
    width: 80,
  },
  {
    field: 'name',
    label: '메시지명',
    type: 'text',
    sortable: true,
    width: 80,
  },
  {
    field: 'comments',
    label: '설명',
    type: 'text',
    width: 70,
    sortable: true,
  },
  {
    field: 'creator',
    label: '작성자',
    type: 'text',
    width: 70,
    sortable: true,
    valueRenderAs(rowData) {
      return rowData.creator?.name;
    },
  },
  {
    field: 'creationDate',
    label: '작성일시',
    type: 'text',
    width: 70,
    sortable: true,
  },
];
