import { TemplateDto } from '@/apis/generated/data-contracts';
import { ITemplateFilterSearchRequest } from '@/pages/system-management/EIMS95105P/types';
import { paths } from '@/routes/paths';
import { convertDateWithFormat } from '@/utils/helpers/date';

import { TBreadcrumb } from '@/types/breadcrumb';
import { IOption } from '@/types/common';
import { ITableViewColumnOption } from '@/types/tableView';

export const templateManageBreadcrumb: TBreadcrumb[] = [
  {
    title: '양식 관리',
    path: paths.template.index,
  },
];

export const conditionOptions: IOption<string>[] = [
  {
    label: '양식명',
    value: 'name',
  },
  {
    label: '작성자',
    value: 'creator',
  },
];

export const templateColumnOptions: ITableViewColumnOption<TemplateDto>[] = [
  {
    field: 'name',
    label: '양식명',
    sortable: true,
  },
  {
    field: 'template',
    label: '파일명',
    valueRenderAs(rowData) {
      return rowData.file?.name;
    },
    sortable: true,
  },
  {
    field: 'creator',
    label: '작성자',
    valueRenderAs(rowData) {
      return rowData.creator?.name;
    },
    sortable: true,
  },
  {
    field: 'creationDate',
    label: '작성일',
    valueRenderAs(rowData) {
      return convertDateWithFormat(rowData.creationDate as string, 'YYYY-MM-DD HH:mm');
    },
    sortable: true,
  },
];

export const templateFilterDefaultValues: ITemplateFilterSearchRequest = {
  cond: conditionOptions[0].value,
  condVal: '',
};
