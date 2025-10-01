import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import { Type } from 'class-transformer';
import { MaxLength, ValidateNested } from 'class-validator';

import { errorMessages } from '@/constants/errorMessage';

export class BusinessSystemModel {
  @MaxLength(50, { message: errorMessages.maxLength(50) })
  resourceId?: string;

  level?: number;

  @MaxLength(50, { message: errorMessages.maxLength(50) })
  code?: string;
  @MaxLength(100, { message: errorMessages.maxLength(100) })
  comments?: string;
  @MaxLength(100, { message: errorMessages.maxLength(100) })
  name: string;
}

class updateBusinessSystemTableModel {
  @ValidateNested({ each: true })
  @Type(() => BusinessSystemModel)
  formData!: BusinessSystemModel[];
}

export const updateBusinessSystemResolver = classValidatorResolver(updateBusinessSystemTableModel);
