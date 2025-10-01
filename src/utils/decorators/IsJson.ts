import { registerDecorator, ValidationOptions } from 'class-validator';

import { isJsonFormat } from '@/utils/helpers/format';

export default function IsJson(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string): void {
    registerDecorator({
      name: 'IsJson',
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: {
        validate(value: string): boolean {
          if (typeof value === 'string') {
            return isJsonFormat(value.replace(/[\n\t ]/g, ''));
          }
          return true;
        },
        defaultMessage: () => {
          return '$property is not valid JSON';
        },
      },
    });
  };
}
