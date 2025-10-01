import { MessageTypeFieldInputTypeEnum, MessageTypeFieldTypeEnum } from '@/apis/generated/data-contracts';

export type TTableDataForm = {
  type: MessageTypeFieldTypeEnum;
  code: string;
  name: string;
  comments?: string;
  inputType: MessageTypeFieldInputTypeEnum;
  defaultValue?: string;
  mandatory?: boolean;
  optionList?: string;
  referencingCommonCode?: boolean;
};
