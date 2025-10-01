import { registerDecorator, ValidationOptions } from 'class-validator';

export default function IsContainSpecialChar(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string): void {
    registerDecorator({
      name: 'IsContainSpecialChar',
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: {
        validate(value: string): boolean {
          if (value === '') return true;
          //eslint-disable-next-line
          const valid = new RegExp(/[ `!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]/).test(value);
          return !valid;
        },
        defaultMessage: () => {
          return '특수문자는 입력이 불가능합니다.';
        },
      },
    });
  };
}
