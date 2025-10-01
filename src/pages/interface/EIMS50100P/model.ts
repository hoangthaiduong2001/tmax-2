import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

import { SaveMappingRequestDto } from '@/apis/generated/data-contracts';
import { ExtendedPropertiesModel, SystemProps } from '@/pages/interface/EIMS50100P/type';
import IsNotBlank from '@/utils/decorators/IsNotBlank';

import { errorMessages } from '@/constants/errorMessage';

class BasicInformationModel {
  @IsNotBlank({ message: errorMessages.required })
  category: string;

  @IsNotBlank({ message: errorMessages.required })
  processingClassification: string;

  @IsNotBlank({ message: errorMessages.required })
  processingMethod: string;
}

export class RequestInterfaceModel {
  resourceId: number;
  @IsNotBlank({ message: errorMessages.required })
  interfaceId: string;
  @IsNotBlank({ message: errorMessages.required })
  channelCode: string;
  @IsNotBlank({ message: errorMessages.required })
  serialNumber: string;

  version: number;
  comments: string;

  targetSystem: SystemProps;
  sourceSystem: SystemProps;

  @ValidateNested()
  @Type(() => BasicInformationModel)
  basicInformation: BasicInformationModel;

  basicInfoExtendedProperties?: ExtendedPropertiesModel[];

  @ValidateNested()
  @Type(() => ExtendedPropertiesModel)
  ExtendedProperties: ExtendedPropertiesModel[];

  CommonHeaderMessage: { [key: string]: string };

  requestMapping?: SaveMappingRequestDto;
  responseMapping?: SaveMappingRequestDto;
}
