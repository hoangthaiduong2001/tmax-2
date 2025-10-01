import { registerDecorator, ValidationArguments, ValidationOptions } from 'class-validator';

enum Message {
  IsContainId = '아이디를 포함할 수 없습니다',
  IsTheSameName = '이름과 동일하게 사용할 수 없습니다',
  IsContainPhone = '휴대폰 번호를 포함할 수 없습니다',
  IsCompletePassword = '영문/숫자/특수문자 조합 8자 이상으로 입력해 주세요',
}

export default function IsValidPassword(validationOptions?: ValidationOptions) {
  let defaultMessage = Message.IsCompletePassword;
  return function (object: object, propertyName: string): void {
    registerDecorator({
      name: 'IsValidPassword',
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: {
        validate(value: string, args: ValidationArguments): boolean {
          if (
            (args.object as { [key: string]: string })?.id?.length &&
            value.includes((args.object as { [key: string]: string })?.id)
          ) {
            defaultMessage = Message.IsContainId;
            return false;
          }

          const phone = (args.object as { [key: string]: string })?.phoneNumber?.replace('-', '');

          if (phone?.length && value.includes(phone)) {
            defaultMessage = Message.IsContainPhone;
            return false;
          }

          if (value === (args.object as { [key: string]: string })?.name) {
            defaultMessage = Message.IsTheSameName;
            return false;
          }

          const valid = new RegExp(/^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&^()_+=])[A-Za-z\d@$!%*#?&^()_+=]{8,}$/).test(
            value
          );
          if (!valid) {
            defaultMessage = Message.IsCompletePassword;
            return false;
          }

          return true;
        },
        defaultMessage: () => {
          return defaultMessage;
        },
      },
    });
  };
}
