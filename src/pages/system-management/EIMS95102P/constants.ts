import { ExtensionPropertyInfoDto, ExtensionPropertyPageQueryResourceTypeEnum } from '@/apis/generated/data-contracts';
import { TFilterSearchRequest } from '@/pages/system-management/EIMS95102P/types';
import { paths } from '@/routes/paths';
import { convertToFullDateTime } from '@/utils/helpers/date';

import { allDropdownOptions } from '@/constants/common';
import { TBreadcrumb } from '@/types/breadcrumb';
import { IOption } from '@/types/common';
import { ITableViewColumnOption } from '@/types/tableView';

export const breadcrumbs: TBreadcrumb[] = [
  {
    title: '시스템 관리',
    path: paths.system.index,
  },
  {
    title: '확장정보 관리',
    path: paths.system.extendedInformation.index,
  },
];

export const totalOptionValue = allDropdownOptions.value;

export const resourceOptions: IOption[] = [
  { ...allDropdownOptions },
  { value: ExtensionPropertyPageQueryResourceTypeEnum.INTERFACE, label: '인터페이스' },
  { value: ExtensionPropertyPageQueryResourceTypeEnum.SOURCE_SYSTEM, label: '소스' },
  { value: ExtensionPropertyPageQueryResourceTypeEnum.TARGET_SYSTEM, label: '타겟' },
];

export const filterDefaultValues: TFilterSearchRequest = {
  handlingType: totalOptionValue,
  interfaceType: totalOptionValue,
  resourceType: totalOptionValue,
  responseType: totalOptionValue,
};

export const columnOptions: ITableViewColumnOption<ExtensionPropertyInfoDto>[] = [
  {
    field: 'resourceType',
    label: '리소스타입',
    type: 'text',
    width: 200,
    sortable: true,
    valueRenderAs(rowData) {
      return resourceOptions.find((item) => item.value === rowData.resourceType)?.label;
    },
  },
  {
    field: 'interfaceType',
    label: '유형',
    type: 'text',
    width: 125,
    sortable: true,
    valueRenderAs(rowData) {
      return rowData.interfaceTypeName === undefined ? allDropdownOptions.label : rowData.interfaceTypeName;
    },
  },
  {
    field: 'handlingType',
    label: '처리구분',
    type: 'text',
    width: 125,
    sortable: true,
    valueRenderAs(rowData) {
      return rowData.handlingTypeName === undefined ? allDropdownOptions.label : rowData.handlingTypeName;
    },
  },
  {
    field: 'responseType',
    label: '처리방식',
    type: 'text',
    width: 125,
    sortable: true,
    valueRenderAs(rowData) {
      return rowData.responseTypeName === undefined ? allDropdownOptions.label : rowData.responseTypeName;
    },
  },
  {
    field: 'priority',
    label: '정렬순서',
    type: 'text',
    width: 125,
  },
  {
    field: 'creator',
    label: '작성자',
    type: 'text',
    width: 125,
    sortable: true,
    valueRenderAs(rowData) {
      return rowData.creator?.name;
    },
  },
  {
    field: 'creationDate',
    label: '작성일',
    width: 125,
    sortable: true,
    valueRenderAs: (rowData: ExtensionPropertyInfoDto) => convertToFullDateTime(rowData.creationDate as string),
  },
];
