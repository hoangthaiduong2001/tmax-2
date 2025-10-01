import { TMessageFieldDto } from '@/components/organisms/commonMessageTableForm/type';
import { BasicInfoModel } from '@/components/organisms/message/types';

import {
  MessageFieldFieldTypeEnum,
  RegisterUserRequestRoleEnum,
  UserPageQueryRoleEnum,
} from '@/apis/generated/data-contracts';
import { paths } from '@/routes/paths';

import { allDropdownOptions } from '@/constants/common';
import { BooleanString } from '@/constants/enum';
import { TBreadcrumb } from '@/types/breadcrumb';
import { IOption } from '@/types/common';

export const messageCreateBreadcrumbs: TBreadcrumb[] = [
  {
    title: '메시지 등록',
    path: paths.message.create,
  },
];

export const messageEditBreadcrumbs: TBreadcrumb[] = [
  {
    title: '통합조회',
    path: paths.integratedInquiry.index,
  },
  {
    title: '메시지 편집',
    path: paths.integratedInquiry.messageEdit,
  },
];

export const userRoleOptions: IOption[] = [
  { ...allDropdownOptions },
  {
    label: '일반사용자',
    value: UserPageQueryRoleEnum.ROLE_NORMAL,
  },
  {
    label: '결재승인자',
    value: UserPageQueryRoleEnum.ROLE_APPROVAL_MANAGER,
  },
  {
    label: '관리자',
    value: UserPageQueryRoleEnum.ROLE_ADMIN,
  },
];

export const messageTypeOptions: IOption<string>[] = [
  {
    label: '전체',
    value: 'NOT',
  },
];

export const conditionOptions: IOption[] = [
  {
    label: '사용자명',
    value: 'name',
  },
  {
    label: '사용자ID',
    value: 'id',
  },
  {
    label: '부서명/직책',
    value: 'partName',
  },
];

export const OptionsDropdown: IOption<RegisterUserRequestRoleEnum>[] = [
  {
    label: '일반사용자',
    value: RegisterUserRequestRoleEnum.ROLE_NORMAL,
  },
  {
    label: '결재승인자',
    value: RegisterUserRequestRoleEnum.ROLE_APPROVAL_MANAGER,
  },
  {
    label: '관리자',
    value: RegisterUserRequestRoleEnum.ROLE_ADMIN,
  },
];

export const MessageFieldTypeOptions: IOption<MessageFieldFieldTypeEnum>[] = [
  {
    label: 'Byte',
    value: MessageFieldFieldTypeEnum.BYTE,
  },
  {
    label: 'Short',
    value: MessageFieldFieldTypeEnum.SHORT,
  },
  {
    label: 'Integer',
    value: MessageFieldFieldTypeEnum.INTEGER,
  },
  {
    label: 'Long',
    value: MessageFieldFieldTypeEnum.LONG,
  },
  {
    label: 'Float',
    value: MessageFieldFieldTypeEnum.FLOAT,
  },
  {
    label: 'Double',
    value: MessageFieldFieldTypeEnum.DOUBLE,
  },
  {
    label: 'Char',
    value: MessageFieldFieldTypeEnum.CHAR,
  },
  {
    label: 'String',
    value: MessageFieldFieldTypeEnum.STRING,
  },
  {
    label: 'Boolean',
    value: MessageFieldFieldTypeEnum.BOOLEAN,
  },
  {
    label: 'Include',
    value: MessageFieldFieldTypeEnum.INCLUDE,
  },
  {
    label: 'Group',
    value: MessageFieldFieldTypeEnum.GROUP,
  },
];

export const MessageFieldArrayTypeOptions: IOption<string>[] = [
  {
    label: 'Not',
    value: 'Not',
  },
  {
    label: 'Fixed',
    value: 'Fixed',
  },
  {
    label: 'Variable',
    value: 'Variable',
  },
];

export const messageBasicInfoInitValues: BasicInfoModel = {
  id: '',
  name: '',
  totalLength: 0,
  inUse: BooleanString.TRUE,
  messageType: 'NOT',
  explanation: '',
  businessSystemCode: '',
  versionInformation: 0,
  useCommonMessage: BooleanString.FALSE,
  useTopMessage: BooleanString.FALSE,
  //extendedProperties: [],
  extended: [],
};

export const initMessageFieldValue: TMessageFieldDto = {
  level: 0,
  sequence: 1,
  physicalName: '',
  logicalName: '',
  fieldType: MessageFieldFieldTypeEnum.STRING,
  length: '',
  decimalSize: '',
  repeatType: 'Not',
  arraySize: '',
  mask: 'false',
  defaultValue: '',
  encryption: 'false',
  metaCheck: '',
};

export const initExtendedPropertiesData = {
  key: '',
  value: '',
};
