import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

export type CommonMessageDto = {
  resourceId: number;
  sequence: number;
  format: string;
  messageId: string;
};

export type TopMessageDto = {
  resourceId: number;
  format: string;
  messageId: string;
};

export class ExtendedPropertiesModel {
  key: string;
  value: string;
  sequence?: number;
  label: string;
  format: string;
}

export class ExtendedPropertiesTableModel {
  @ValidateNested({ each: true })
  @Type(() => ExtendedPropertiesModel)
  ExtendedProperties: ExtendedPropertiesModel[];
}
