import dayjs from 'dayjs';

import { MIN_DATE, nameIdUserSearchOptions } from '@/constants/common';
import { IPlainObject, TFilterCondition, TMessageInquiry } from '@/types/common';
import { ITableViewColumnOption } from '@/types/tableView';

export const messageInquiryListColumnsConfig: ITableViewColumnOption<IPlainObject>[] = [
  {
    field: 'messageId',
    label: '메시지ID	',
    type: 'text',
    width: 50,
    sortable: true,
  },
  {
    field: 'name',
    label: '메시지명',
    type: 'text',
    width: 50,
    sortable: true,
  },
  {
    field: 'comments',
    label: '설명',
    type: 'text',
    width: 80,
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

export const messageInquiryDetailColumnsConfig: ITableViewColumnOption<IPlainObject>[] = [
  {
    field: 'level',
    label: '레벨',
    type: 'text',
    width: 60,
  },
  {
    field: 'physicalName',
    label: '물리명',

    width: 80,
    type: 'text',
  },
  {
    field: 'logicalName',
    label: '논리명',

    width: 80,
    type: 'text',
  },
  {
    field: 'fieldType',
    label: '타입',
    width: 80,
    type: 'text',
  },
  {
    field: 'length',
    label: '길이',
    width: 70,
    type: 'text',
  },
  {
    field: 'decimalSize',
    label: '소수',
    width: 70,
    type: 'text',
  },
  {
    field: 'defaultValue',
    label: '기본값',
    width: 70,
    type: 'text',
  },
];

export const defaultConditionOptionsSearch: TFilterCondition = {
  key: nameIdUserSearchOptions[0].value,
  value: '',
};

export type TDateRange = Pick<TMessageInquiry, 'fromDate' | 'toDate'>;

export const commonMessageFilterDefaultValues: TMessageInquiry = {
  all: nameIdUserSearchOptions[0].value,
  fromDate: MIN_DATE,
  toDate: dayjs().format('YYYY-MM-DD'),
};
