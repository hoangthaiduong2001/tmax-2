import { registerDecorator, ValidationArguments, ValidationOptions } from 'class-validator';

export function IsActiveRequire(fieldName: string, fieldValue: string, validationOptions?: ValidationOptions) {
  return (object: object, propertyName: string) => {
    registerDecorator({
      name: 'IsActiveRequire',
      target: object.constructor,
      propertyName: propertyName,
      constraints: [fieldName],
      options: validationOptions,
      validator: {
        validate(value: string, args: ValidationArguments): boolean {
          return (args.object as { [key: string]: string })?.[fieldName]?.trim() === fieldValue;
        },
        defaultMessage: () => {
          return '$property is required';
        },
      },
    });
  };
}
