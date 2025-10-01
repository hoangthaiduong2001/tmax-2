import { IPlainObject } from '@/types/common';
import { ITableViewColumnOption } from '@/types/tableView';

export const columnMessageVersionInquiry: ITableViewColumnOption<IPlainObject>[] = [
  {
    field: 'version',
    label: '버전',
    sortable: false,
    width: 80,
  },
  {
    field: 'updater',
    label: '작성자',
    sortable: false,
    width: 160,
    valueRenderAs(rowData) {
      return rowData.updater.name;
    },
  },
];
