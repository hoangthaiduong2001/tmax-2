import { registerDecorator, ValidationArguments, ValidationOptions } from 'class-validator';

import { inputMethodsType } from '@/pages/foundation-data-manage/shared/ExtendedInformation/utils';

export default function IsTypeForOptionList(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string): void {
    registerDecorator({
      name: 'IsTypeForOptionList',
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: {
        validate(value: string, args: ValidationArguments) {
          const inputType = args.object['inputType'];

          if (inputMethodsType === inputType) {
            return true;
          }

          //check if value is string and end with ; and not include ;;
          if (!value || value[value.length - 1] !== ';' || value.includes(';;')) {
            return false;
          }

          if (/\s/.test(value)) {
            // check if value has ; ; and not include space
            return false;
          }

          const options = value.split(';').filter((part) => part.trim() !== ''); //['A,B', 'C,D']

          for (const option of options) {
            const [label, value] = option.split(','); // [A, B]
            if (!label || !value) {
              return false;
            }
          }

          return true;
        },
        defaultMessage(args: ValidationArguments) {
          const inputType = args.object['inputType'];

          if (inputMethodsType === inputType) {
            return '모든 문자열이 허용되지만 비워둘 수는 없습니다.';
          } else {
            return '옵션 리스트 형식이 올바르지 않습니다.';
          }
        },
      },
    });
  };
}
