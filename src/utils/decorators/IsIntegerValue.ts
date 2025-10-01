import { registerDecorator, ValidationOptions } from 'class-validator';

export function IsIntegerValue(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string): void {
    registerDecorator({
      name: 'IsIntegerValue',
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      constraints: [],
      validator: {
        validate(value: string | number) {
          if (typeof value === 'string') {
            // Convert the string value to an integer
            const parsedValue = Number(value);
            return Number.isInteger(parsedValue);
          } else if (typeof value === 'number') {
            // Check if the numeric value is an integer
            return Number.isInteger(value);
          }
          return false; // Invalid value
        },
        defaultMessage() {
          return '값은 정수여야 합니다.';
        },
      },
    });
  };
}
