import { CommonCodeTableDto } from '@/pages/foundation-data-manage/EIMS95101P/type';
import { paths } from '@/routes/paths';
import { convertToFullDateTime } from '@/utils/helpers/date';

import { TBreadcrumb } from '@/types/breadcrumb';
import { IOption, TFilterCondition } from '@/types/common';
import { ITableViewColumnOption } from '@/types/tableView';

export const commonCodeManagementBreadcrumbs: TBreadcrumb[] = [
  {
    title: '기초정보관리',
    path: paths.basicInformation.index,
  },
  {
    path: paths.basicInformation.commonCode.index,
    title: '공통 코드 관리',
  },
];

export const searchInputDropdownOptions: IOption[] = [
  {
    label: '공통코드명',
    value: 'name',
  },
  { label: '공통코드ID', value: 'code' },
  {
    label: '작성자',
    value: 'creator',
  },
];

export const commonCodeColumnOptions: ITableViewColumnOption<CommonCodeTableDto>[] = [
  {
    field: 'code',
    label: '공통코드 ID',
    sortable: true,
  },
  {
    field: 'name',
    label: '공통코드 명',
    sortable: true,
  },
  {
    field: 'comments',
    label: '공통코드 설명',
    sortable: false,
  },
  {
    field: 'creator',
    label: '작성자',
    sortable: true,
    valueRenderAs(rowData) {
      return rowData?.creator?.name;
    },
  },
  {
    field: 'creationDate',
    label: '작성일',
    sortable: true,
    valueRenderAs(rowData) {
      return convertToFullDateTime(rowData.creationDate as string);
    },
  },
];

export const commonCodeDefaultCondition: TFilterCondition = { key: 'name', value: '' };
