import { ExtensionPropertyResourceTypeEnum } from '@/apis/generated/data-contracts';
import { paths } from '@/routes/paths';

import { TBreadcrumb } from '@/types/breadcrumb';
import { IOption } from '@/types/common';

export const exInfoDetailBreadcrumb: TBreadcrumb[] = [
  {
    title: '시스템 관리',
    path: paths.system.index,
  },
  {
    title: '확장정보 관리',
    path: paths.system.extendedInformation.index,
  },
  {
    title: '확장정보 상세',
    path: paths.system.extendedInformation.detail,
  },
];

export const exInfoEditBreadcrumb: TBreadcrumb[] = [
  {
    title: '시스템 관리',
    path: paths.system.index,
  },
  {
    title: '확장정보 관리',
    path: paths.system.extendedInformation.index,
  },
  {
    title: '확장정보 편집',
    path: paths.system.extendedInformation.edit,
  },
];

export const resourceTypeOptions: IOption[] = [
  {
    label: '인터페이스',
    value: ExtensionPropertyResourceTypeEnum.INTERFACE,
  },
  {
    label: '타겟',
    value: ExtensionPropertyResourceTypeEnum.TARGET_SYSTEM,
  },
  {
    label: '소스',
    value: ExtensionPropertyResourceTypeEnum.SOURCE_SYSTEM,
  },
];
