import { MessageFieldDto } from '@/apis/generated/data-contracts';

import { Modify } from '@/types/utils';

export type TMessageFieldDto = Modify<
  MessageFieldDto,
  {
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
    repeatType?: string;
    metaCheck?: string;
  }
>;

export type TMessageFieldTableDto = {
  formData: TMessageFieldDto[];
};
