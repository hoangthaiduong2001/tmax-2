import { TMessageFieldDto } from '@/components/organisms/commonMessageTableForm/type';

import { paths } from '@/routes/paths';

import { interfaceTypeOptions } from '@/constants/common';
import { BooleanString } from '@/constants/enum';
import { TBreadcrumb } from '@/types/breadcrumb';

export const commonHeaderMessageCreateBreadcrumbs: TBreadcrumb[] = [
  {
    title: '기초정보관리',
    path: paths.basicInformation.index,
  },
  {
    title: '공통헤더 메시지 관리',
    path: paths.basicInformation.commonHeaderMessage.index,
  },
  {
    title: '공통헤더  메시지 등록',
    path: paths.basicInformation.commonHeaderMessage.create,
  },
];

export const basicInfoCommonHeaderMessageInitialValues = {
  interfaceType: interfaceTypeOptions[0].value,
  externalAgencyCode: '',
  messageId: '',
  name: '',
  totalLength: '',
  inUse: BooleanString.TRUE,
  comments: '',
  externalAgencyCodeName: '',
};

export const initCommonHeaderMessageFormValue: TMessageFieldDto = {
  sequence: 0,
  level: 1,
  physicalName: '',
  logicalName: '',
  length: '',
  decimalSize: '',
  defaultValue: '',
  arraySize: '',
  fieldType: '',
  encryption: '',
  mask: '',
  repeatType: '',
  metaCheck: '',
};
