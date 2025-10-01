import { IsNotEmpty } from 'class-validator';

export class FormModel {
  // Apply the IsNotEmpty decorator to field1 property with a custom error message
  @IsNotEmpty({ message: 'This field can not empty' })
  field1: string;

  field5: string;

  field6: string;
}
