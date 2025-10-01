import { IPlainObject } from '@/types/common';
import { ITableViewColumnOption } from '@/types/tableView';

export const columnCommonCodeProps: ITableViewColumnOption<IPlainObject>[] = [
  {
    field: 'code',
    label: 'ID',
    sortable: false,
    width: 120,
  },
  {
    field: 'name',
    label: '필드명',
    sortable: false,
    width: 130,
  },
  {
    field: 'comments',
    label: '설명',
    sortable: false,
    width: 130,
  },
  {
    field: 'attribute',
    label: '속성',
    sortable: false,
    width: 130,
  },
];
