import { registerDecorator, ValidationOptions } from 'class-validator';

export function IsValidDelimiter(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string): void {
    registerDecorator({
      name: 'IsOnlyValidCharacters',
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: {
        validate(value: string): boolean {
          if (value === '') return false;
          for (const char of value) {
            if (char !== '/' && char !== '_' && char !== '-') {
              return false;
            }
          }
          return true;
        },
        defaultMessage() {
          return '구분자 입력 ( - _ / 가능)';
        },
      },
    });
  };
}
