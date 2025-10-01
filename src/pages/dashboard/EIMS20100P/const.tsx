import { Typography } from '@mui/material';

import { InterfaceDefinitionInfoStateEnum, SortTypeEnum } from '@/apis/generated/data-contracts';
import { paths } from '@/routes/paths';
import { convertDateWithFormat } from '@/utils/helpers/date';

import { TBreadcrumb } from '@/types/breadcrumb';
import { IPlainObject } from '@/types/common';
import { ITableViewColumnOption } from '@/types/tableView';

export const columnOptionsMessage: ITableViewColumnOption<IPlainObject>[] = [
  {
    field: 'messageId',
    label: '메시지 ID',
    width: 160,
  },
  {
    field: 'name',
    label: '메시지명',
    width: 90,
  },
  {
    field: 'businessSystemCode',
    label: '업무 시스템',
    width: 90,
  },
  {
    field: 'creationDate',
    label: '작성일자',
    valueRenderAs: (rowData) => (
      <Typography>{convertDateWithFormat(rowData.creationDate, 'YYYY-MM-DD HH:mm')}</Typography>
    ),
  },
];

export const columnOptionsInterfaceBase: ITableViewColumnOption<IPlainObject>[] = [
  {
    field: 'interfaceId',
    label: '인터페이스 ID',
  },
  {
    field: 'interfaceType',
    label: '유형',
    valueRenderAs: (rowData) => rowData?.interfaceType ?? '',
  },
  {
    field: 'state',
    label: '진행상태',
    valueRenderAs: (rowData) => rowData?.state ?? '',
  },
];

export const columnOptionsInterfaceAprrovalBase: ITableViewColumnOption<IPlainObject>[] = [
  {
    field: 'interfaceId',
    label: '인터페이스 ID',
  },
  {
    field: 'comments',
    label: '설명',
    valueRenderAs: (rowData) => rowData?.comments ?? '',
  },
  {
    field: 'interfaceTypeName',
    label: '유형',
    valueRenderAs: (rowData) => rowData?.interfaceTypeName ?? '',
  },
  {
    field: 'sourceSystemName',
    label: '소스시스템코드',
    valueRenderAs: (rowData) => rowData?.sourceSystemName ?? '',
  },
  {
    field: 'targetSystemName',
    label: '타겟시스템코드',
    valueRenderAs: (rowData) => rowData?.targetSystemName ?? '',
  },
  {
    field: 'handlingTypeName',
    label: '처리구분',
    valueRenderAs: (rowData) => rowData?.handlingTypeName ?? '',
  },
  {
    field: 'responseTypeName',
    label: '처리방식',
    valueRenderAs: (rowData) => rowData?.responseTypeName ?? '',
  },
  {
    field: 'state',
    label: '진행상태',
  },
  {
    field: 'creator',
    label: '작성자',
    valueRenderAs(rowData) {
      return rowData.creator?.name;
    },
  },
  {
    field: 'creationDate',
    label: '작성일자',
    valueRenderAs: (rowData) => convertDateWithFormat(rowData.creationDate as string, 'YYYY-MM-DD HH:mm'),
  },
  {
    field: 'approvalManager',
    label: '결재승인자',
    valueRenderAs: (rowData) => (rowData?.approvalManager as string) ?? '',
  },
  {
    field: 'approvalDate',
    label: '승인일자',
    valueRenderAs: (rowData) => convertDateWithFormat(rowData.approvalDate as string, 'YYYY-MM-DD HH:mm'),
  },
];

export const columnOptionsErrorBase: ITableViewColumnOption<IPlainObject>[] = [
  {
    field: 'interfaceId',
    label: '인터페이스 ID',
  },
  {
    field: 'interfaceType',
    label: '유형',
  },
  {
    field: 'state',
    label: '상태',
  },
  {
    field: 'creationDate',
    label: '작성일자',
    valueRenderAs: (rowData) => (
      <Typography>{convertDateWithFormat(rowData.creationDate, 'YYYY-MM-DD HH:mm')}</Typography>
    ),
  },
];

export const dashboardBreadcrumb: TBreadcrumb[] = [
  {
    title: 'Dashboard',
    path: paths.dashboard.index,
  },
];

export const dashboardTablePageSize = 10;

export const queryParamsTable = {
  pageSize: dashboardTablePageSize,
  sortType: SortTypeEnum.DESC,
  sortKey: 'creationDate',
};

export const navigateState = {
  stateProceedingUser: [
    InterfaceDefinitionInfoStateEnum.REGISTERED,
    InterfaceDefinitionInfoStateEnum.APPROVAL_IN_PROGRESS,
    InterfaceDefinitionInfoStateEnum.SAVED,
    InterfaceDefinitionInfoStateEnum.APPROVAL_REJECTED,
  ],
  stateProgressApproval: [InterfaceDefinitionInfoStateEnum.APPROVAL_IN_PROGRESS],
  stateError: [InterfaceDefinitionInfoStateEnum.DEPLOY_ERROR],
  stateComplete: [InterfaceDefinitionInfoStateEnum.DEPLOYED, InterfaceDefinitionInfoStateEnum.DEPLOY_ERROR],
};
