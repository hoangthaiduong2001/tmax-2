import { MessageTypeInfoDto } from '@/apis/generated/data-contracts';
import { TFilterSearchRequest } from '@/pages/foundation-data-manage/EIMS85101P/types';
import { paths } from '@/routes/paths';
import { convertDateWithFormat } from '@/utils/helpers/date';

import { allDropdownOptions } from '@/constants/common';
import { BooleanString } from '@/constants/enum';
import { TBreadcrumb } from '@/types/breadcrumb';
import { ITableViewColumnOption } from '@/types/tableView';

export const messageTypeBreadcrumb: TBreadcrumb[] = [
  {
    title: '시스템 관리',
    path: paths.system.index,
  },
  {
    title: '메시지 타입 확장정보 관리',
    path: paths.system.messageTypeExtendedInformation.index,
  },
];

export const searchFormInitialValues = {
  messageType: 'all',
  inUse: BooleanString.TRUE,
};

export const messageTypeColumnOptions: ITableViewColumnOption<MessageTypeInfoDto>[] = [
  {
    field: 'messageType',
    label: '메세지타입',
    sortable: false,
    valueRenderAs(rowData) {
      return rowData.messageTypeName;
    },
  },
  {
    field: 'comments',
    label: '설명',
    sortable: false,
  },
  {
    field: 'priority',
    label: '정렬순서',
    sortable: true,
  },
  {
    field: 'inUse',
    label: '사용여부',
    sortable: false,
    valueRenderAs(rowData) {
      return rowData.inUse ? '사용' : '사용하지 않음';
    },
  },
  {
    field: 'creator',
    label: '작성자',
    sortable: false,
    valueRenderAs(rowData) {
      return rowData.creator?.name;
    },
  },
  {
    field: 'creationDate',
    label: '작성일',
    sortable: true,
    valueRenderAs(rowData) {
      return convertDateWithFormat(rowData.creationDate as string, 'YYYY-MM-DD HH:mm');
    },
  },
];

export const totalOptionValue = allDropdownOptions.value;

export const filterDefaultValues: TFilterSearchRequest = {
  code: totalOptionValue,
  inUse: BooleanString.TRUE,
};
