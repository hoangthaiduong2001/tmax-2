import { registerDecorator, ValidationOptions } from 'class-validator';

export default function IsNotHasValue(values: string[], validationOptions?: ValidationOptions) {
  return (object: object, propertyName: string): void => {
    registerDecorator({
      name: 'IsRelatedNotHas',
      target: object.constructor,
      propertyName,
      options: validationOptions,
      validator: {
        validate(value: string): boolean {
          return values?.includes(value);
        },
        defaultMessage: () => {
          return 'Please fill this field';
        },
      },
    });
  };
}
