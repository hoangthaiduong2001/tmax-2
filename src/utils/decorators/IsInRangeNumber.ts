import { registerDecorator, ValidationArguments, ValidationOptions } from 'class-validator';

export function IsInRangeNumber(min: number, max: number, validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string): void {
    registerDecorator({
      name: 'IsInRangeNumber',
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      constraints: [min, max],
      validator: {
        validate(value: string | number, args: ValidationArguments) {
          const [minValue, maxValue] = args.constraints;

          const parsedValue = Number(value);
          return parsedValue >= minValue && parsedValue <= maxValue;
        },
        defaultMessage(args: ValidationArguments) {
          const [minValue, maxValue] = args.constraints;
          return `(${minValue} ~ ${maxValue}) 범위 안에 입력하세요.`;
        },
      },
    });
  };
}
