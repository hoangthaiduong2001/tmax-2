import { Control, FieldErrors } from 'react-hook-form';

import { BasicInfoModel, ExInfoModel } from '@/pages/foundation-data-manage/shared/ExtendedInformation/model';

import { IOption } from '@/types/common';

export interface IBasicInfoForm {
  control: Control<BasicInfoModel>;
  errors: FieldErrors<BasicInfoModel>;
  messageTypeList?: IOption[];
}

export type TExInfoManageData = {
  formData: ExInfoModel[];
};

export type TBasicForm = {
  messageTypeName?: string;
  messageType?: string;
  comments: string;
  inUse: string;
  priority: string;
};

export enum ModifiedMessageTypeFieldRequestInputTypeEnum {
  SELECT_BOX = 'SELECT_BOX',
  TEXT = 'TEXT',
  COMBO_BOX = 'COMBO_BOX',
  READ_ONLY = 'READ_ONLY',
}
