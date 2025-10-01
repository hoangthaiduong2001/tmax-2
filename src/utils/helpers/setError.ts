import { Path, UseFormSetError } from 'react-hook-form';

import { ErrorResponseDto } from '@/apis/generated/data-contracts';

import { duplicatedMessageFieldsPropValue, ERROR_MESSAGE } from '@/constants/error';
import { IPlainObject, TMessageValidationError } from '@/types/common';

type TMessage = 'HEADER' | 'COMMON';

const setFieldErrorMessageFn = <TBasicInfoModel extends IPlainObject, TTableMessageModel extends IPlainObject>({
  error,
  setBasicInfoError,
  setTableMessageError,
  fieldArrayPath = 'formData' as Path<TBasicInfoModel>,
  type,
}: {
  setBasicInfoError: UseFormSetError<TBasicInfoModel>;
  setTableMessageError: UseFormSetError<TTableMessageModel>;
  fieldArrayPath?: Path<TBasicInfoModel>;
  error: ErrorResponseDto;
  type: TMessage;
}) => {
  if ((error.args?.[0] as TMessageValidationError)?.errors) {
    const errors = (error.args?.[0] as TMessageValidationError).errors;

    for (let i = 0; i < errors.length; i++) {
      const { code, rowIndex, args, fieldName } = errors[i] || {};

      if (code === 'MSG_VAL_028') {
        if (type === 'HEADER') {
          setBasicInfoError('interfaceType' as Path<TBasicInfoModel>, {
            message: ERROR_MESSAGE?.[code].description || ERROR_MESSAGE?.[code].descriptionEn,
          });
          continue;
        }
      }

      if (duplicatedMessageFieldsPropValue.includes(code)) {
        if (Array.isArray(args[1])) {
          args[1]?.map((itemIndex) => {
            setTableMessageError(
              `${fieldArrayPath}.${itemIndex}.${ERROR_MESSAGE?.[code].field}` as Path<TTableMessageModel>,
              {
                message: ERROR_MESSAGE?.[code].description || ERROR_MESSAGE?.[code].descriptionEn,
              }
            );
          });
        }
        continue;
      }

      if (fieldName === 'messageFields') {
        setTableMessageError(`${fieldArrayPath}.${rowIndex}.${args[1].toString()}` as Path<TTableMessageModel>, {
          message: ERROR_MESSAGE?.[code].description || ERROR_MESSAGE?.[code].descriptionEn,
        });
        continue;
      }

      if (fieldName === 'message') {
        setTableMessageError(`${args[0].toString()}` as Path<TTableMessageModel>, {
          message: ERROR_MESSAGE?.[code].description || ERROR_MESSAGE?.[code].descriptionEn,
        });
        continue;
      }

      if (rowIndex !== null) {
        setTableMessageError(
          `${fieldArrayPath}.${rowIndex}.${ERROR_MESSAGE?.[code].field}` as Path<TTableMessageModel>,
          {
            message: ERROR_MESSAGE?.[code].description || ERROR_MESSAGE?.[code].descriptionEn,
          }
        );
        continue;
      }

      setBasicInfoError(fieldName as Path<TBasicInfoModel>, {
        message: ERROR_MESSAGE?.[code].description || ERROR_MESSAGE?.[code].descriptionEn,
      });
    }
  }
};

export { setFieldErrorMessageFn };
