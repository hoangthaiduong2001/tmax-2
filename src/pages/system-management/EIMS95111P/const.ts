import { UseFormReturn } from 'react-hook-form';

import { CreateDeploySystemRequestTypeEnum, DeploySystemTypeEnum } from '@/apis/generated/data-contracts';
import { DeploySystemInitValues } from '@/pages/system-management/EIMS95111P/type';
import { paths } from '@/routes/paths';

import { BooleanString } from '@/constants/enum';
import { TBreadcrumb } from '@/types/breadcrumb';
import { IOption } from '@/types/common';

export const booleanStringOptionsSelectType: IOption<string>[] = [
  {
    label: '연계서버',
    value: CreateDeploySystemRequestTypeEnum.LINK_SYSTEM,
  },
  {
    label: '업무시스템',
    value: CreateDeploySystemRequestTypeEnum.BUSINESS_SYSTEM,
  },
];

export const createDeploySystemBreadcrumbs: TBreadcrumb[] = [
  {
    title: '시스템 관리',
    path: paths.system.index,
  },
  {
    title: '배포 시스템 관리',
    path: paths.system.deploySystem.index,
  },
  {
    title: '배포 시스템 관리 등록',
    path: paths.system.deploySystem.create,
  },
];

export const updateDeployServerBreadcrumbs: TBreadcrumb[] = [
  {
    title: '시스템 관리',
    path: paths.system.index,
  },
  {
    title: '배포 시스템 관리',
    path: paths.system.deploySystem.index,
  },
  {
    title: '배포 시스템 관리 편집',
    path: paths.system.deploySystem.edit,
  },
];

export const deploySystemInitValues: DeploySystemInitValues = {
  deployServerCode: '',
  type: DeploySystemTypeEnum.LINK_SYSTEM,
  businessSystemCodes: [],
  inputBusinessSystem: [],
  linkSystemCode: '',
  inputDeployServerCode: '',
  urls: [],
  validLinkSystemType: true,
  validBusinessSystemType: true,
  inUse: BooleanString.TRUE,
};

export interface FormDeployServerProps {
  formControl: UseFormReturn<DeploySystemInitValues>;
}

export enum CodeErrorDuplicateEnum {
  DEP_012 = 'DEP_012',
  DEP_014 = 'DEP_014',
}
