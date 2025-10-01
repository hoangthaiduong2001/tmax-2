import { registerDecorator, ValidationArguments, ValidationOptions } from 'class-validator';

import { errorMessages } from '@/constants/errorMessage';

export function IsMatchPassword(validationOptions?: ValidationOptions) {
  return (object: object, propertyName: string) => {
    registerDecorator({
      name: 'IsMatchPassword',
      target: object.constructor,
      propertyName: propertyName,
      constraints: ['password'],
      options: validationOptions,
      validator: {
        validate(value: string, args: ValidationArguments): boolean {
          return (args.object as { [key: string]: string })?.password === value;
        },
        defaultMessage() {
          return errorMessages.confirmPasswordNotMatch;
        },
      },
    });
  };
}
