import { BasicInfoModel } from '@/components/organisms/message/types';

import { TCommonMessage } from '@/pages/common-message/types';
import { paths } from '@/routes/paths';

import { BooleanString } from '@/constants/enum';
import { TBreadcrumb } from '@/types/breadcrumb';

export const commonMessageDefaultValues: BasicInfoModel = {
  id: '',
  name: '',
  totalLength: 0,
  explanation: '',
  inUse: BooleanString.TRUE,
  versionInformation: 0,
  businessSystemCode: '',
  messageType: 'NOT',
  extended: [],
};

export const messageFieldCreateFormValues: TCommonMessage = {
  sequence: 0,
  level: 1,
  physicalName: '',
  logicalName: '',
  length: '',
  decimalSize: '',
  defaultValue: '',
  comments: 'Not',
  arraySize: '',
  include: '',
  fieldType: 'STRING',
  mask: 'false',
  encryption: 'false',
};

export const createCommonMessageBreadcrumb: TBreadcrumb[] = [
  {
    title: '공통메시지 관리',
    path: paths.commonMessage.index,
  },
  {
    title: '공통메시지 등록',
    path: paths.commonMessage.create,
  },
];

export const detailCommonMessageBreadcrumb: TBreadcrumb[] = [
  {
    title: '공통메시지 관리',
    path: paths.commonMessage.index,
  },
  {
    title: '공통메시지 상세',
    path: paths.commonMessage.detail,
  },
];

export const editCommonMessageBreadcrumb: TBreadcrumb[] = [
  {
    title: '공통메시지 관리',
    path: paths.commonMessage.index,
  },
  {
    title: '공통메시지 편집',
    path: paths.commonMessage.edit,
  },
];

export const typeDropdownOption = [
  {
    label: 'Byte',
    value: 'BYTE',
  },
  {
    label: 'Short',
    value: 'SHORT',
  },
  {
    label: 'Integer',
    value: 'INTEGER',
  },
  {
    label: 'Long',
    value: 'LONG',
  },
  {
    label: 'Float',
    value: 'FLOAT',
  },
  {
    label: 'Double',
    value: 'DOUBLE',
  },
  {
    label: 'Char',
    value: 'CHAR',
  },
  {
    label: 'String',
    value: 'STRING',
  },
  {
    label: 'Boolean',
    value: 'BOOLEAN',
  },
  {
    label: 'Include',
    value: 'INCLUDE',
  },
  {
    label: 'Group',
    value: 'GROUP',
  },
];

export const repeatTypeDropdownOption = [
  {
    value: 'Not',
    label: 'Not',
  },
  {
    value: 'Fixed',
    label: 'Fixed',
  },
  {
    value: 'Variable',
    label: 'Variable',
  },
];
