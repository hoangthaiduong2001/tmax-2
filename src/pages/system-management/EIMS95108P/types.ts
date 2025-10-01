import { MaxLength } from 'class-validator';

import { CreateExtensionPropertyRequestResourceTypeEnum } from '@/apis/generated/data-contracts';
import { ExInfoModel } from '@/pages/foundation-data-manage/shared/ExtendedInformation/model';
import IsNotBlank from '@/utils/decorators/IsNotBlank';
import IsOnlyNumber from '@/utils/decorators/IsOnlyNumber';

import { errorMessages } from '@/constants/errorMessage';

export class ExtensionPropertyModel {
  @IsNotBlank({ message: errorMessages.required })
  @MaxLength(100, { message: errorMessages.maxLength(100) })
  resourceType: CreateExtensionPropertyRequestResourceTypeEnum;

  @IsNotBlank({ message: errorMessages.required })
  @MaxLength(100, { message: errorMessages.maxLength(100) })
  interfaceType: string;

  @IsNotBlank({ message: errorMessages.required })
  @MaxLength(100, { message: errorMessages.maxLength(100) })
  handlingType: string;

  @IsNotBlank({ message: errorMessages.required })
  @MaxLength(100, { message: errorMessages.maxLength(100) })
  responseType: string;

  @IsOnlyNumber({ message: errorMessages.onlyNumber })
  priority?: number;

  @MaxLength(100, { message: errorMessages.maxLength(100) })
  comments?: string;

  fields?: ExInfoModel[];
}
