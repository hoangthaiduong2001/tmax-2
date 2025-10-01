import { useMutation, UseMutationResult, useQuery, UseQueryResult } from '@tanstack/react-query';

import {
  DeleteMessageDataDto,
  DeleteMessageErrorDto,
  ErrorResponseDto,
  ExcelConvertDataDto,
  ExcelConvertPayloadDto,
  GetCommonMessageHierarchyDataDto,
  GetCommonMessageHierarchyErrorDto,
  GetCommonMessageHierarchyParamsDto,
  GetMessageDetailDataDto,
  GetMessageDetailErrorDto,
  GetMessageListPageDataDto,
  GetMessageListPageErrorDto,
  GetMessageListPageParamsDto,
  ImpactDataDto,
  ImpactErrorDto,
  MessageTypeFieldDto,
  MessageTypeFieldTypeEnum,
  RegisterMessageDataDto,
  RegisterMessageErrorDto,
  SaveDataDto,
  SaveErrorDto,
  SaveMessageFieldRequestDto,
  SaveMessageFieldRequestFieldTypeEnum,
  SaveMessageRequestTypeEnum,
  UpdateMessageDataDto,
  UpdateMessageErrorDto,
  UpdateMessageFieldRequestDto,
  UpdateMessageRequestDto,
  ValidateDataDto,
  ValidateErrorDto,
} from '@/apis/generated/data-contracts';
import { Message } from '@/apis/generated/Message';
import { TSaveCommonHeaderMessagePayloadDto } from '@/pages/foundation-data-manage/EIMS85103P/types';
import {
  TDeleteCommonHeaderMessagePayloadDto,
  TUpdateCommonHeaderMessagePayloadDto,
} from '@/pages/foundation-data-manage/EIMS85106P/types';
import { MessageBasicInfoModel } from '@/pages/message/EIMS40100P/model';
import { convertBooleanString, removeEmptyProperties } from '@/utils/helpers/format';

import httpClient from '@/config/httpClient';
import { messageTypeOptions } from '@/constants/common';

export const queryKeys = {
  getAll: 'getMessageList',
  getDetail: 'getMessageDetail',
};

const messageApi = new Message(httpClient);

export const useGetMessageList = ({
  queryParams,
  onError,
  enabled,
  onSuccess,
}: {
  queryParams: GetMessageListPageParamsDto;
  onError: (res: ErrorResponseDto) => void;
  enabled?: boolean;
  onSuccess?: (res: GetMessageListPageDataDto) => void;
}): UseQueryResult<GetMessageListPageDataDto, GetMessageListPageErrorDto> => {
  return useQuery({
    queryKey: [queryKeys.getAll, queryParams],
    queryFn: () => {
      return messageApi.getMessageListPage(removeEmptyProperties(queryParams));
    },
    keepPreviousData: true,
    onError: (res: ErrorResponseDto) => {
      onError(res);
    },
    onSuccess,
    enabled,
  });
};

export const useGetMessageByResourceId = ({
  resourceId,
  onError,
  isEnabled = true,
  forceRefetchKey,
}: {
  isEnabled?: boolean;
  resourceId: number;
  forceRefetchKey?: string;
  onError?: (err: GetMessageDetailErrorDto) => void;
}): UseQueryResult<GetMessageDetailDataDto, GetMessageDetailErrorDto> => {
  return useQuery({
    queryKey: [queryKeys.getDetail, [resourceId, forceRefetchKey]],
    queryFn: () => {
      return messageApi.getMessageDetail(resourceId);
    },
    onError(err) {
      onError?.(err);
    },
    keepPreviousData: true,

    enabled: Boolean(isEnabled && !!resourceId),
  });
};

export const useCreateMessage = (
  extendedProperties: MessageTypeFieldDto[],
  messageType: string
): UseMutationResult<SaveDataDto, SaveErrorDto, MessageBasicInfoModel> => {
  return useMutation({
    mutationFn: (payload: MessageBasicInfoModel) => {
      const {
        id,
        name,
        comments,
        messageType,
        businessSystemCode,
        extended,
        topMessages,
        inUse,
        commonMessages,
        messageFields,
        resourceId,
      } = payload;

      const newMessageFields: SaveMessageFieldRequestDto[] = messageFields?.reduce((acc, currentField) => {
        if (!currentField?.['isReadOnly']) {
          const {
            level,
            physicalName,
            logicalName,
            decimalSize,
            arraySize,
            metaCheck,
            repeatType,
            mask,
            defaultValue,
            encryption,
            fieldType,
            length,
            ...rest
          } = currentField;

          const extendedField = (extendedProperties || []).filter(
            (extended: MessageTypeFieldDto) => extended.type === MessageTypeFieldTypeEnum.FIELD_PROPERTY
          );

          const fieldValue = {
            level: level,
            sequence: acc.length,
            physicalName: physicalName,
            logicalName: logicalName,
            decimalSize: decimalSize,
            arraySize: arraySize,
            metaCheck: metaCheck,
            repeatType: repeatType,
            mask: convertBooleanString(mask),
            defaultValue: defaultValue,
            encryption: convertBooleanString(encryption),
            fieldType: SaveMessageFieldRequestFieldTypeEnum[fieldType],
            length: length,
            properties: extendedField.map((property) => {
              const { code = '', name, sequence } = property;
              return {
                key: code,
                value: rest?.[code] || '',
                format: messageType || '',
                label: name || '',
                sequence: sequence || 0,
              };
            }),
          };

          acc.push(fieldValue);
        }

        return acc;
      }, [] as SaveMessageFieldRequestDto[]);

      return messageApi.save({
        messageId: id,
        name,
        comments,
        type: SaveMessageRequestTypeEnum.BODY,
        formats: messageType === messageTypeOptions[0].value ? [] : [messageType], //선택 안 함 옵션인 경우 format값이 빈 배열
        properties: extended,
        businessSystemCode: businessSystemCode,
        inUse: convertBooleanString(inUse),
        parentMessages: topMessages,
        commonMessages: commonMessages,
        messageFields: newMessageFields?.length ? newMessageFields : undefined,
        resourceId: resourceId,
      });
    },
  });
};

export const useRegistMessage = (): UseMutationResult<
  RegisterMessageDataDto,
  RegisterMessageErrorDto,
  { resourceId: number }
> => {
  return useMutation({
    mutationFn: (payload) => {
      const { resourceId } = payload;

      return messageApi.registerMessage(resourceId);
    },
  });
};

export const useGetMessageInquiry = ({
  queryParams,
  onSuccess,
  onError,
  enabled = true,
}: {
  queryParams: GetCommonMessageHierarchyParamsDto;
  onSuccess?: (res: GetCommonMessageHierarchyDataDto) => void;
  onError?: (err: ErrorResponseDto) => void;
  enabled?: boolean;
}): UseQueryResult<GetCommonMessageHierarchyDataDto, GetCommonMessageHierarchyErrorDto> => {
  return useQuery({
    queryKey: [queryKeys.getAll, queryParams],
    queryFn: () => {
      return messageApi.getCommonMessageHierarchy(queryParams);
    },
    keepPreviousData: true,
    onSuccess,
    onError,
    enabled,
  });
};

export const useSaveCommonHeaderMessage = (): UseMutationResult<
  SaveDataDto,
  SaveErrorDto,
  TSaveCommonHeaderMessagePayloadDto
> => {
  return useMutation({
    mutationFn: (payload: TSaveCommonHeaderMessagePayloadDto) => {
      const { inUse, messageFields, messageId, comments, externalAgencyCode, interfaceType, name, resourceId } =
        payload;

      const newMessageField = messageFields.map((rowData, index) => {
        const {
          mask,
          encryption,
          fieldType,
          level,
          logicalName,
          physicalName,
          arraySize,
          decimalSize,
          defaultValue,
          length,
        } = rowData;

        return removeEmptyProperties({
          fieldType,
          level: +level,
          logicalName,
          physicalName,
          sequence: index,
          arraySize,
          decimalSize,
          defaultValue,
          length,
          mask: mask ? convertBooleanString(mask) : undefined,
          encryption: encryption ? convertBooleanString(encryption) : undefined,
        });
      });

      return messageApi.save(
        removeEmptyProperties({
          interfaceType,
          externalAgencyCode,
          type: SaveMessageRequestTypeEnum.HEADER,
          messageId,
          name,
          comments,
          inUse: convertBooleanString(inUse),
          messageFields: newMessageField.length ? newMessageField : undefined,
          resourceId,
        })
      );
    },
  });
};

export const useDeleteCommonHeaderMessage = (): UseMutationResult<
  DeleteMessageDataDto,
  DeleteMessageErrorDto,
  TDeleteCommonHeaderMessagePayloadDto
> => {
  return useMutation({
    mutationFn: ({ resourceId }: TDeleteCommonHeaderMessagePayloadDto) => {
      return messageApi.deleteMessage(resourceId);
    },
  });
};

export const useUpdateCommonHeaderMessage = (): UseMutationResult<
  UpdateMessageDataDto,
  UpdateMessageErrorDto,
  TUpdateCommonHeaderMessagePayloadDto
> => {
  return useMutation({
    mutationFn: ({ resourceId, data }: TUpdateCommonHeaderMessagePayloadDto) => {
      const { businessSystemCode, comments, externalAgencyCode, inUse, interfaceType, messageFields = [] } = data;

      const newMessageFields = messageFields.map((item, index) => {
        const {
          mask,
          level,
          logicalName,
          physicalName,
          arraySize,
          decimalSize,
          defaultValue,
          encryption,
          length,
          fieldType,
          comments,
          include,
          properties,
        } = item;

        return removeEmptyProperties({
          sequence: index,
          level: +level,
          logicalName,
          physicalName,
          fieldType,
          decimalSize,
          arraySize,
          defaultValue,
          length,
          mask: mask ? convertBooleanString(mask) : undefined,
          encryption: encryption ? convertBooleanString(encryption) : undefined,
          comments,
          include,
          properties,
        });
      });

      const newData = removeEmptyProperties({
        ...data,
        businessSystemCode,
        comments,
        externalAgencyCode,
        interfaceType,
        inUse,
        messageFields: newMessageFields.length ? newMessageFields : undefined,
      });

      return messageApi.updateMessage(resourceId, newData as UpdateMessageRequestDto);
    },
  });
};

export const useUpdateMessage = (
  extendedProperties: MessageTypeFieldDto[],
  messageType: string
): UseMutationResult<UpdateMessageDataDto, UpdateMessageErrorDto, MessageBasicInfoModel> => {
  return useMutation({
    mutationFn: (payload: MessageBasicInfoModel) => {
      const {
        name,
        comments,
        messageType,
        businessSystemCode,
        extended,
        topMessages,
        inUse,
        commonMessages,
        messageFields,
        resourceId,
      } = payload;

      const newMessageField: UpdateMessageFieldRequestDto[] = messageFields?.reduce((acc, currentField) => {
        if (!currentField?.['isReadOnly']) {
          const {
            level,
            physicalName,
            logicalName,
            decimalSize,
            arraySize,
            metaCheck,
            repeatType,
            mask,
            defaultValue,
            encryption,
            fieldType,
            length,
            ...rest
          } = currentField;

          const extendedField = (extendedProperties || []).filter(
            (extended: MessageTypeFieldDto) => extended.type === MessageTypeFieldTypeEnum.FIELD_PROPERTY
          );
          const newFieldValue = {
            level: level,
            sequence: newMessageField.length,
            physicalName: physicalName,
            logicalName: logicalName,
            decimalSize: decimalSize,
            arraySize: arraySize,
            metaCheck: metaCheck,
            repeatType: repeatType,
            mask: convertBooleanString(mask),
            defaultValue: defaultValue,
            encryption: convertBooleanString(encryption),
            fieldType: SaveMessageFieldRequestFieldTypeEnum[fieldType],
            length: length,
            properties: extendedField.map((property) => {
              const { code = '', name, sequence } = property;
              return {
                key: code,
                value: rest?.[code] || '',
                format: messageType || '',
                label: name || '',
                sequence: sequence || 0,
              };
            }),
          };

          acc.push(newFieldValue);
        }

        return acc;
      }, [] as UpdateMessageFieldRequestDto[]);

      return messageApi.updateMessage(resourceId, {
        name,
        comments,
        formats: messageType === messageTypeOptions[0].value ? [] : [messageType],
        properties: extended,
        businessSystemCode: businessSystemCode,
        inUse: convertBooleanString(inUse),
        parentMessages: topMessages,
        commonMessages: commonMessages,
        messageFields: newMessageField.length ? newMessageField : undefined,
      });
    },
  });
};

export const useGetMessageImpact = ({
  resourceId,
  onError,
  enabled = true,
}: {
  resourceId: number;
  onError?: (err: ImpactErrorDto) => void;
  enabled?: boolean;
}): UseQueryResult<ImpactDataDto, ImpactErrorDto> => {
  return useQuery({
    queryKey: [queryKeys.getAll, resourceId],
    queryFn: () => {
      return messageApi.impact(resourceId);
    },
    keepPreviousData: true,
    onError,
    enabled: enabled && !!resourceId,
  });
};

export const useUploadFileExcel = (): UseMutationResult<
  ExcelConvertDataDto,
  ErrorResponseDto,
  ExcelConvertPayloadDto,
  unknown
> => {
  return useMutation({
    mutationFn: (payload: ExcelConvertPayloadDto) => {
      return messageApi.excelConvert(payload);
    },
  });
};

export const useGetValidateMessageByResourceId = ({
  resourceId,
  onError,
}: {
  resourceId?: string;
  onError?: (err: ValidateErrorDto) => void;
}): UseQueryResult<ValidateDataDto, ValidateErrorDto> => {
  return useQuery({
    queryKey: [queryKeys.getAll, resourceId],
    queryFn: () => {
      return messageApi.validate(Number(resourceId));
    },
    onError,
    keepPreviousData: true,
    enabled: !!resourceId,
  });
};

// Here, I use the useMutation method instead of the method implemented with useQuery
// because in this special case, I need to proactively process data as soon as I need to call the API with resouceId.
export const useGetMessageDetailByResourceId = (): UseMutationResult<
  GetMessageDetailDataDto,
  GetMessageDetailErrorDto,
  number
> => {
  return useMutation({
    mutationFn: (resourceId: number) => {
      return messageApi.getMessageDetail(resourceId);
    },
  });
};
