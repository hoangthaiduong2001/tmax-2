import { BusinessSystemModel } from '@/pages/system-management/EIMS95103P/types';
import { paths } from '@/routes/paths';

import { TBreadcrumb } from '@/types/breadcrumb';
import { IOption, IPlainObject } from '@/types/common';
import { TTableFormColumn } from '@/types/tableForm';

export const columnBusinessTableOptions: TTableFormColumn<IPlainObject>[] = [
  {
    field: 'code',
    label: '체계 ID',
    type: 'input',
    maxLength: 50,
  },
  {
    field: 'name',
    label: '체계명',
    type: 'input',
    maxLength: 100,
  },
  {
    field: 'comments',
    label: '비고',
    type: 'input',
    maxLength: 100,
  },
];

export const initBusinessFormValue: BusinessSystemModel = {
  level: 1,
  resourceId: '',
  name: '업무코드',
  code: '',
};

export type TCreateCommonHeaderBusinessData = {
  formData: BusinessSystemModel[];
};

export const businessStageOptions: IOption<string>[] = [
  {
    label: '1단 그리드',
    value: '1',
  },
  {
    label: '2단 그리드',
    value: '2',
  },
  {
    label: '3단 그리드',
    value: '3',
  },
  {
    label: '4단 그리드',
    value: '4',
  },
  {
    label: '5단 그리드',
    value: '5',
  },
];

export const businessSettingInitValues = {
  businessDropdownStage: '',
};

export const businessSystemBreadcrumb: TBreadcrumb[] = [
  {
    title: '시스템 관리',
    path: paths.system.index,
  },
  {
    title: '업무시스템체계 설정',
    path: paths.system.interfaceId,
  },
];
