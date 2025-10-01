import { UseFormReturn } from 'react-hook-form';

import { CommonCodeModel, CommonCodeModelProperty } from '@/pages/foundation-data-manage/EIMS95107P/model';
import { paths } from '@/routes/paths';

import { TBreadcrumb } from '@/types/breadcrumb';

export const createCommonCodeBreadcrumbs: TBreadcrumb[] = [
  {
    title: '기초정보 관리',
    path: paths.basicInformation.commonHeaderMessage.index,
  },
  {
    title: '공통코드 관리',
    path: paths.basicInformation.commonCode.index,
  },
  {
    title: '공통코드 등록',
    path: paths.basicInformation.commonCode.create,
  },
];

export const editCommonCodeBreadcrumbs: TBreadcrumb[] = [
  {
    title: '기초정보 관리',
    path: paths.basicInformation.index,
  },
  {
    title: '공통코드 관리',
    path: paths.basicInformation.commonCode.index,
  },
  {
    title: '공통코드 편집',
    path: paths.basicInformation.commonCode.edit,
  },
];

export const commonCodeInitValues: CommonCodeModel = {
  code: '',
  name: '',
  comments: '',
  inUse: true,
  base: false,
};

export const commonCodePropertyInitValues: CommonCodeModelProperty = {
  sequence: 1,
  code: '',
  name: '',
  comments: '',
  attribute: '',
};

export interface FormCommonCodeProps {
  formControlCommonCode: UseFormReturn<CommonCodeModel>;
  isBaseCommonCode?: boolean;
}
