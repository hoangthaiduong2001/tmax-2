import { registerDecorator, ValidationArguments, ValidationOptions } from 'class-validator';

import { IPlainObject } from '@/types/common';

const IsLargerThanWithCondition = (
  number: number,
  property: string,
  values: string[],
  validationOptions?: ValidationOptions
) => {
  return (object: object, propertyName: string): void => {
    registerDecorator({
      name: 'IsLargerThanWithCondition',
      target: object.constructor,
      propertyName,
      options: validationOptions,
      constraints: [property],
      validator: {
        validate(value: string, args: ValidationArguments): boolean {
          const [relatedPropertyName] = args.constraints;

          const relatedValue = (args.object as IPlainObject)[relatedPropertyName];

          return !values?.includes(relatedValue)
            ? true
            : value.length >= number && new RegExp(/^[a-zA-Z]+$/).test(value);
        },
        defaultMessage: () => {
          return 'Something went wrong!';
        },
      },
    });
  };
};

export default IsLargerThanWithCondition;
