import { ArrayMinSize, IsArray, IsNotEmpty, IsString } from 'class-validator';

import { errorMessages } from '@/constants/errorMessage';

export class DeploySystemModel {
  @IsNotEmpty({ message: errorMessages.required })
  deployServerCode: string;

  @IsArray()
  @IsString({ each: true })
  @ArrayMinSize(1, { message: 'URL에는 요소가 1개 이상 포함되어야 합니다.' })
  urls: string[];

  @IsNotEmpty({ message: errorMessages.required })
  type: string;

  @IsNotEmpty({ message: errorMessages.required })
  linkSystemCode: string;

  @IsNotEmpty({ message: errorMessages.required })
  inUse: string;

  @IsNotEmpty({ message: errorMessages.required })
  businessSystemCodes: string;
}
