import { paths } from '@/routes/paths';

import { BooleanString } from '@/constants/enum';
import { TBreadcrumb } from '@/types/breadcrumb';
import { IOption, IPlainObject } from '@/types/common';
import { TTableFormColumn } from '@/types/tableForm';

export const createCommonCodeColumnOptions: TTableFormColumn<IPlainObject>[] = [
  {
    field: 'code',
    label: 'ID',
    type: 'input',
    placeholder: 'Placeholder',
    width: 288,
    isSticky: true,
  },
  {
    field: 'name',
    label: '필드명',
    type: 'input',
    placeholder: 'Placeholder',
    width: 288,
    isSticky: true,
  },
  {
    field: 'comments',
    label: '설명	',
    type: 'input',
    placeholder: 'Placeholder',
    width: 288,
    isSticky: true,
  },
  {
    field: 'attribute',
    label: '속성',
    type: 'input',
    placeholder: 'Placeholder',
    width: 288,
  },
];

export const deployServerDetailBreadcrumbs: TBreadcrumb[] = [
  {
    title: '시스템 관리',
    path: paths.system.index,
  },
  {
    title: '배포 시스템 관리',
    path: paths.system.deploySystem.index,
  },
  {
    title: '배포 시스템 관리 상세',
    path: paths.system.deploySystem.detail,
  },
];

export const booleanStringOptionsSelectType: IOption<string>[] = [
  {
    label: '연계서버',
    value: BooleanString.TRUE,
  },
  {
    label: '업무시스템',
    value: BooleanString.FALSE,
  },
];
