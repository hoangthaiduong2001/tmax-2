import { registerDecorator, ValidationOptions } from 'class-validator';

export default function IsOnlyNumber(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string): void {
    registerDecorator({
      name: 'IsOnlyNumber',
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: {
        validate(value: string): boolean {
          if (value === '') return true;
          return new RegExp(/^[0-9]+$/).test(value);
        },
        defaultMessage: () => {
          return '$property must be only contain number';
        },
      },
    });
  };
}
