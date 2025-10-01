import {
  MessageTypeFieldDto,
  MessageTypeFieldInputTypeEnum,
  MessageTypeFieldTypeEnum,
} from '@/apis/generated/data-contracts';
import { BasicInfoModel } from '@/pages/foundation-data-manage/shared/ExtendedInformation/model';
import { ModifiedMessageTypeFieldRequestInputTypeEnum } from '@/pages/foundation-data-manage/shared/ExtendedInformation/type';
import { paths } from '@/routes/paths';

import { BooleanString } from '@/constants/enum';
import { TBreadcrumb } from '@/types/breadcrumb';
import { IOption } from '@/types/common';

export const exInfoMessageCreateBreadcrumbs: TBreadcrumb[] = [
  {
    title: '시스템 관리',
    path: paths.system.index,
  },
  {
    title: '메시지 타입 확장정보 관리',
    path: paths.system.messageTypeExtendedInformation.index,
  },
  {
    title: '메시지 타입 확장정보 등록',
    path: paths.system.messageTypeExtendedInformation.create,
  },
];

export const basicInfoInitialValues: BasicInfoModel = {
  messageType: '',
  priority: '',
  comments: '',
  inUse: BooleanString.TRUE,
};

export const dropdownOption: IOption<string>[] = [
  {
    label: '필수',
    value: BooleanString.TRUE,
  },
  {
    label: '선택',
    value: BooleanString.FALSE,
  },
];

const inputMethodConvert = () => {
  return Object.entries(ModifiedMessageTypeFieldRequestInputTypeEnum).map(([key]) => ({
    label: key,
    value: key,
  }));
};

export const inputMethodOptions = inputMethodConvert();

export const initialValueTableMessage: MessageTypeFieldDto = {
  type: MessageTypeFieldTypeEnum.MESSAGE_PROPERTY,
  code: '',
  name: '',
  inputType: MessageTypeFieldInputTypeEnum.SELECT_BOX,
};

export const initialValueTableField: MessageTypeFieldDto = {
  type: MessageTypeFieldTypeEnum.FIELD_PROPERTY,
  code: '',
  name: '',
  inputType: MessageTypeFieldInputTypeEnum.SELECT_BOX,
};
