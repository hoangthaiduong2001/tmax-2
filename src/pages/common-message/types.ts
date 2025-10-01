import { MessageExtendedPropertyDto } from '@/apis/generated/data-contracts';

export type TCommonMessage = {
  sequence: number; //no
  level: number;
  physicalName: string;
  logicalName: string;
  decimalSize?: string;
  arraySize?: string; //repeatTimes
  comments?: string; //repeatType
  mask?: string; // BooleanString; //masking
  defaultValue?: string;
  encryption?: string;
  include?: string; //metaCheck
  properties?: MessageExtendedPropertyDto[]; //EncodeJSO
  fieldType: string;
  length?: string;
};

export type TCreateCommonMessageData = {
  formData: TCommonMessage[];
};
