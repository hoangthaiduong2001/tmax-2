import { DeploySystemInfoTypeEnum } from '@/apis/generated/data-contracts';
import { DeployManagerFormType, DeploySystemTableDto } from '@/pages/system-management/EIMS95106P/types';
import { paths } from '@/routes/paths';
import { convertDateWithFormat } from '@/utils/helpers/date';

import { booleanStringOptions } from '@/constants/common';
import { BooleanString } from '@/constants/enum';
import { TBreadcrumb } from '@/types/breadcrumb';
import { IOption, TFilterCondition } from '@/types/common';
import { ITableViewColumnOption } from '@/types/tableView';

export const conditionOptions: IOption[] = [
  {
    label: '배포서버명',
    value: 'deployServerCodeName',
  },
  {
    label: '배포서버코드',
    value: 'deployServerCode',
  },
  {
    label: '작성자',
    value: 'creator',
  },
];
export const defaultConditionOptions: TFilterCondition = {
  key: conditionOptions[0].value,
  value: '',
};

export const deployManageBreadcrumb: TBreadcrumb[] = [
  {
    title: '시스템 관리',
    path: paths.system.index,
  },
  {
    title: '배포 시스템 관리',
    path: paths.system.deploySystem.list,
  },
];

export const typeOptions: IOption<string>[] = [
  {
    label: '전체',
    value: '',
  },
  {
    label: '연계서버',
    value: DeploySystemInfoTypeEnum.LINK_SYSTEM,
  },
  {
    label: '업무시스템',
    value: DeploySystemInfoTypeEnum.BUSINESS_SYSTEM,
  },
];

export const filterDefaultValues: DeployManagerFormType = {
  types: '',
  inUse: BooleanString.TRUE,
};

export const templateColumnOptions: ITableViewColumnOption<DeploySystemTableDto>[] = [
  {
    field: 'deployServerCode',
    label: '배포서버코드',
    sortable: true,
    valueRenderAs(rowData) {
      return rowData.deployServerCode || '';
    },
  },
  {
    field: 'deployServerCodeName',
    label: '배포서버명',
    sortable: true,
    valueRenderAs(rowData) {
      return rowData.deployServerCodeName || '';
    },
  },
  {
    field: 'type',
    label: '유형',
    sortable: true,
    valueRenderAs(rowData) {
      return rowData.type === DeploySystemInfoTypeEnum.LINK_SYSTEM ? '연계서버' : '업무시스템';
    },
  },
  {
    field: 'typeDetail',
    label: '유형상세',
    valueRenderAs(rowData) {
      return rowData.type === DeploySystemInfoTypeEnum.LINK_SYSTEM
        ? rowData.linkSystemCodeName
        : (rowData.businessSystemCodeNames || []).join(',');
    },
  },
  {
    field: 'inUse',
    label: '사용여부',
    valueRenderAs(rowData) {
      return rowData.inUse ? booleanStringOptions[0].label : booleanStringOptions[1].label;
    },
  },
  {
    field: 'creator',
    label: '작성자',
    sortable: true,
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
