import { MessageExtendedPropertyDto } from '@/apis/generated/data-contracts';

export type TCommonHeaderMessageCreateDto = {
  sequence: number;
  level: number;
  physicalName: string;
  logicalName: string;
  decimalSize?: string;
  arraySize?: string;
  comments?: string;
  mask?: string;
  defaultValue?: string;
  encryption?: string;
  include?: string;
  properties?: MessageExtendedPropertyDto[];
  fieldType: string;
  length?: string;
};

export type TCreateCommonHeaderMessageData = {
  formData: TCommonHeaderMessageCreateDto[];
};

export type TCommonHeaderMessageDto = {
  sequence: number;
  level: number;
  physicalName: string;
  logicalName: string;
  decimalSize?: string;
  arraySize?: string;
  mask?: string;
  defaultValue?: string;
  encryption?: string;
  fieldType: string;
  length?: string;
};
