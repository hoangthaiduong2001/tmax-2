import { Type } from 'class-transformer';
import { IsNotEmpty, MaxLength, ValidateNested } from 'class-validator';

import { CreateCommonCodePropertyRequestDto } from '@/apis/generated/data-contracts';
import IsNotBlank from '@/utils/decorators/IsNotBlank';

import { errorMessages } from '@/constants/errorMessage';

export class CommonCodeModel {
  @IsNotBlank({ message: errorMessages.required })
  @MaxLength(50, { message: errorMessages.maxLength(50) })
  code: string;

  @IsNotBlank({ message: errorMessages.required })
  @MaxLength(200, { message: errorMessages.maxLength(200) })
  name: string;

  comments: string;

  inUse: boolean;

  base?: boolean;
}

export class CommonCodeModelUpdate {
  @IsNotBlank({ message: errorMessages.required })
  name: string;

  comments?: string;
  inUse: boolean;
  base?: boolean;
  properties?: CreateCommonCodePropertyRequestDto[];
}

export class CommonCodeModelProperty {
  @IsNotEmpty({ message: errorMessages.required })
  sequence: number;

  @IsNotEmpty({ message: errorMessages.required })
  code: string;

  @IsNotEmpty({ message: errorMessages.required })
  name: string;

  comments?: string;

  attribute?: string;

  base?: boolean;
}

export class CommonCodePropertyModel {
  @ValidateNested({ each: true })
  @Type(() => CommonCodeModelProperty)
  formData!: CommonCodeModelProperty[];
}
