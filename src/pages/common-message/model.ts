import { IsNotEmpty } from 'class-validator';

import { MessageExtendedPropertyModel } from '@/pages/message/EIMS40100P/model';
import IsNotBlank from '@/utils/decorators/IsNotBlank';
import IsOnlyNumber from '@/utils/decorators/IsOnlyNumber';

import { BooleanString } from '@/constants/enum';
import { errorMessages } from '@/constants/errorMessage';

export class CommonMessageTableModel {
  no: number;
  lv: string;
  @IsNotBlank({ message: 'Insert Physical Name' })
  physicalName: string;

  @IsNotBlank({ message: 'Insert Logical Name' })
  logicalName: string;

  @IsNotEmpty({ message: 'Insert Type' })
  type: string;

  @IsOnlyNumber({ message: 'Please, Enter Number into Length' })
  length: number;

  @IsOnlyNumber({ message: 'Please, Enter Number into Decimal' })
  decimal: number;

  @IsNotEmpty({ message: 'Insert Default Value' })
  defaultValue: string;

  @IsNotEmpty({ message: 'Insert RepeatType' })
  repeatType: string;

  @IsOnlyNumber({ message: 'Please, Enter Number into Repeat Count' })
  repeatCount: number;

  @IsNotEmpty({ message: 'Insert RepeatType' })
  masking: boolean;

  @IsNotEmpty({ message: 'Insert RepeatType' })
  fieldEncryption: boolean;

  @IsNotEmpty({ message: 'Insert RepeatType' })
  metaCheck: boolean;

  @IsNotEmpty({ message: 'Insert RepeatType' })
  encodeJSON: boolean;

  @IsNotEmpty({ message: 'Insert RepeatType' })
  data: string;
}

export class CommonMessageFormModel {
  @IsNotBlank({ message: errorMessages.required })
  commonMessageID: string;

  @IsNotBlank({ message: errorMessages.required })
  commonMessageName: string;

  @IsNotBlank({ message: errorMessages.required })
  inUse: BooleanString;

  totalLength: number;

  @IsNotBlank({ message: errorMessages.required })
  explanation: string;

  versionInformation: number;

  messageType: string;
  extended?: MessageExtendedPropertyModel;

  businessSystemCode: string;
}
