import {
  MessageTypeFieldDto,
  MessageTypeFieldInputTypeEnum,
  MessageTypeFieldTypeEnum,
} from '@/apis/generated/data-contracts';
import { paths } from '@/routes/paths';

import { TBreadcrumb } from '@/types/breadcrumb';

export const exInfoMessageDetailBreadcrumbs: TBreadcrumb[] = [
  {
    title: '시스템 관리',
    path: paths.system.index,
  },
  {
    title: '메시지 타입 확장정보 관리',
    path: paths.system.messageTypeExtendedInformation.index,
  },
  {
    title: '메시지 타입 확장정보 상세',
    path: paths.system.messageTypeExtendedInformation.detail,
  },
];

export const exInfoMessageEditBreadcrumbs: TBreadcrumb[] = [
  {
    title: '시스템 관리',
    path: paths.system.index,
  },
  {
    title: '메시지 타입 확장정보 관리',
    path: paths.system.messageTypeExtendedInformation.index,
  },
  {
    title: '메시지 타입 확장정보 편집',
    path: paths.system.messageTypeExtendedInformation.detail,
  },
];

export const exInfoDetailFields = [
  {
    label: '메시지 타입',
    fieldName: 'messageTypeName',
  },
  {
    label: '정렬순서',
    fieldName: 'priority',
  },
  {
    label: '설명',
    fieldName: 'comments',
  },
];

export const initialValueTableMessage: MessageTypeFieldDto = {
  type: MessageTypeFieldTypeEnum.MESSAGE_PROPERTY,
  code: '',
  name: '',
  inputType: MessageTypeFieldInputTypeEnum.SELECT_BOX,
  defaultValue: '',
  comments: '',
  optionList: [],
};

export const initialValueTableField: MessageTypeFieldDto = {
  type: MessageTypeFieldTypeEnum.FIELD_PROPERTY,
  code: '',
  name: '',
  inputType: MessageTypeFieldInputTypeEnum.SELECT_BOX,
  defaultValue: '',
  comments: '',
  optionList: [],
};
