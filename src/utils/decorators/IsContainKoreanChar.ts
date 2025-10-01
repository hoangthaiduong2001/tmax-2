import { registerDecorator, ValidationOptions } from 'class-validator';

export default function IsContainKoreanChar(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string): void {
    registerDecorator({
      name: 'IsContainKoreanChar',
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: {
        validate(value: string): boolean {
          if (value === '') return true;
          const valid = new RegExp(/[ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/).test(value);
          return !valid;
        },
        defaultMessage: () => {
          return '한글은 사용할 수 없습니다';
        },
      },
    });
  };
}
