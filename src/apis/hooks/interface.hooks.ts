import { useMutation, UseMutationResult, useQuery, UseQueryResult } from '@tanstack/react-query';

import {
  DeleteInterfaceDefinitionDataDto,
  DeleteInterfaceDefinitionErrorDto,
  GetInterfaceDefinitionByResourceIdDataDto,
  GetInterfaceDefinitionByResourceIdErrorDto,
  GetInterfaceDefinitionListDataDto,
  GetInterfaceDefinitionListErrorDto,
  GetInterfaceDefinitionListParamsDto,
  RegisterInterfaceDefinitionDataDto,
  RegisterInterfaceDefinitionErrorDto,
  SaveInterfaceDefinitionDataDto,
  SaveInterfaceDefinitionErrorDto,
  SaveMappingRequestDto,
  SaveMessageFieldRequestFieldTypeEnum,
  SaveMessageRequestTypeEnum,
  UpdateRegisteredInterfaceDataDto,
  UpdateRegisteredInterfaceErrorDto,
  Validate1DataDto,
  Validate1ErrorDto,
} from '@/apis/generated/data-contracts';
import { InterfaceManagement } from '@/apis/generated/InterfaceManagement';
import { RequestInterfaceModel } from '@/pages/interface/EIMS50100P/model';
import { formatResourceIdRule } from '@/pages/interface/EIMS50100P/utils';
import { convertBooleanString, removeEmptyProperties, removeOnlyDisplayProps } from '@/utils/helpers/format';

import httpClient from '@/config/httpClient';

export const queryKeys = {
  getAll: 'getInterfaceList',
  getDetail: 'getInterfaceDetail',
};

const interfaceApi = new InterfaceManagement(httpClient);

export const useGetInterfaceList = ({
  queryParams,
  onError,
  enabled = true,
}: {
  queryParams: GetInterfaceDefinitionListParamsDto;
  onError: (res: GetInterfaceDefinitionListErrorDto) => void;
  enabled?: boolean;
}): UseQueryResult<GetInterfaceDefinitionListDataDto, GetInterfaceDefinitionListErrorDto> => {
  return useQuery({
    queryKey: [queryKeys.getAll, queryParams],
    queryFn: () => {
      return interfaceApi.getInterfaceDefinitionList(removeEmptyProperties(queryParams));
    },
    keepPreviousData: true,
    enabled,
    onError,
  });
};

export const useGetInterfaceByResourceId = ({
  resourceId,
  onError,
  enabled = true,
}: {
  enabled?: boolean;
  resourceId: number;
  onError?: (err: GetInterfaceDefinitionByResourceIdErrorDto) => void;
}): UseQueryResult<GetInterfaceDefinitionByResourceIdDataDto, GetInterfaceDefinitionByResourceIdErrorDto> => {
  return useQuery({
    queryKey: [queryKeys.getDetail, resourceId],
    queryFn: () => {
      return interfaceApi.getInterfaceDefinitionByResourceId(resourceId);
    },
    keepPreviousData: true,
    enabled: Boolean(enabled && !!resourceId),
    onError,
  });
};

export const useSaveInterface = (): UseMutationResult<
  SaveInterfaceDefinitionDataDto,
  SaveInterfaceDefinitionErrorDto,
  RequestInterfaceModel
> => {
  return useMutation({
    mutationFn: (payload: RequestInterfaceModel) => {
      const {
        resourceId,
        channelCode,
        serialNumber,
        comments,
        ExtendedProperties,
        targetSystem,
        sourceSystem,
        basicInformation,
        requestMapping,
        responseMapping,
        basicInfoExtendedProperties,
      } = payload;

      const { category, processingClassification, processingMethod } = basicInformation;

      return interfaceApi.saveInterfaceDefinition({
        requestMapping,
        responseMapping,
        resourceId,
        interfaceId: formatResourceIdRule({
          category,
          processingClassification,
          processingMethod,
          channelCode,
          sourceSystemCode: sourceSystem.code,
          targetSystemCode: targetSystem.code,
          serialNumber,
        }),
        channelCode,
        serialNumber,
        comments,
        interfaceType: basicInformation.category,
        handlingType: basicInformation.processingClassification,
        responseType: basicInformation.processingMethod,
        propertyList: [...(ExtendedProperties || []), ...(basicInfoExtendedProperties || [])],
        sourceSystem: {
          systemCode: sourceSystem.code,
          propertyList: [...(sourceSystem.properties || []), ...(sourceSystem.extendedProperties || [])],
          requestMessage: {
            ...sourceSystem.requestMessage,
            messageId: sourceSystem.requestMessage.messageId || '',
            type: SaveMessageRequestTypeEnum.BODY,
            properties: sourceSystem.requestMessage.properties?.map((property) => {
              const key = Object.keys(property)[0];
              const value = Object.values(property)[0];
              return { key: key, value: value, label: key, format: sourceSystem.requestMessage.messageType };
            }),
            messageFields: removeOnlyDisplayProps(sourceSystem?.requestMessage.messageFields || [], true).map(
              (field) => {
                return {
                  ...field,
                  mask: convertBooleanString(field.mask),
                  encryption: convertBooleanString(field.encryption),
                  include: field.include?.resourceId,
                  fieldType: field.fieldType as SaveMessageFieldRequestFieldTypeEnum,
                };
              }
            ),
          },
          responseMessage: {
            ...sourceSystem.responseMessage,
            messageId: sourceSystem.responseMessage.messageId || '',
            type: SaveMessageRequestTypeEnum.BODY,
            properties: sourceSystem.responseMessage.properties?.map((property) => {
              const key = Object.keys(property)[0];
              const value = Object.values(property)[0];
              return { key: key, value: value, label: key, format: sourceSystem.requestMessage.messageType };
            }),
            messageFields: removeOnlyDisplayProps(sourceSystem.responseMessage.messageFields || [], true).map(
              (field) => {
                return {
                  ...field,
                  mask: convertBooleanString(field.mask),
                  encryption: convertBooleanString(field.encryption),
                  include: field.include?.resourceId,
                  fieldType: field.fieldType as SaveMessageFieldRequestFieldTypeEnum,
                };
              }
            ),
          },
        },
        targetSystem: {
          systemCode: targetSystem.code,
          propertyList: [...(targetSystem.properties || []), ...(targetSystem.extendedProperties || [])],
          requestMessage: {
            ...targetSystem.requestMessage,
            messageId: targetSystem.requestMessage.messageId || '',
            type: SaveMessageRequestTypeEnum.BODY,
            properties: targetSystem.requestMessage.properties?.map((property) => {
              const key = Object.keys(property)[0];
              const value = Object.values(property)[0];
              return { key: key, value: value, label: key, format: targetSystem.requestMessage.messageType };
            }),
            messageFields: removeOnlyDisplayProps(targetSystem.requestMessage.messageFields || [], true).map(
              (field) => {
                return {
                  ...field,
                  mask: convertBooleanString(field.mask),
                  encryption: convertBooleanString(field.encryption),
                  include: field.include?.resourceId,
                  fieldType: field.fieldType as SaveMessageFieldRequestFieldTypeEnum,
                };
              }
            ),
          },
          responseMessage: {
            ...targetSystem.responseMessage,
            messageId: targetSystem.responseMessage.messageId || '',
            type: SaveMessageRequestTypeEnum.BODY,
            properties: targetSystem.responseMessage.properties?.map((property) => {
              const key = Object.keys(property)[0];
              const value = Object.values(property)[0];
              return { key: key, value: value, label: key, format: targetSystem.requestMessage.messageType };
            }),
            messageFields: removeOnlyDisplayProps(targetSystem.responseMessage.messageFields || [], true).map(
              (field) => {
                return {
                  ...field,
                  mask: convertBooleanString(field.mask),
                  encryption: convertBooleanString(field.encryption),
                  include: field.include?.resourceId,
                  fieldType: field.fieldType as SaveMessageFieldRequestFieldTypeEnum,
                };
              }
            ),
          },
        },
      } as any);
    },
  });
};

export const useRegistInterface = (): UseMutationResult<
  RegisterInterfaceDefinitionDataDto,
  RegisterInterfaceDefinitionErrorDto,
  { resourceId: number }
> => {
  return useMutation({
    mutationFn: (payload) => {
      const { resourceId } = payload;

      return interfaceApi.registerInterfaceDefinition(resourceId);
    },
  });
};

export const useUpdateInterface = (): UseMutationResult<
  UpdateRegisteredInterfaceDataDto,
  UpdateRegisteredInterfaceErrorDto,
  RequestInterfaceModel
> => {
  return useMutation({
    mutationFn: (
      payload: RequestInterfaceModel & {
        requestMapping?: SaveMappingRequestDto;
        responseMapping?: SaveMappingRequestDto;
      }
    ) => {
      const {
        resourceId,
        channelCode,
        serialNumber,
        comments,
        ExtendedProperties,
        targetSystem,
        sourceSystem,
        basicInformation,
        requestMapping,
        responseMapping,
      } = payload;

      const { category, processingClassification, processingMethod } = basicInformation;

      return interfaceApi.updateRegisteredInterface(resourceId, {
        requestMapping,
        responseMapping,
        interfaceId: formatResourceIdRule({
          category,
          processingClassification,
          processingMethod,
          channelCode,
          sourceSystemCode: sourceSystem.code,
          targetSystemCode: targetSystem.code,
          serialNumber,
        }),
        channelCode,
        serialNumber,
        comments,
        interfaceType: basicInformation.category,
        handlingType: basicInformation.processingClassification,
        responseType: basicInformation.processingMethod,
        propertyList: ExtendedProperties,
        sourceSystem: {
          systemCode: sourceSystem.code,
          propertyList: sourceSystem.properties,
          requestMessage: {
            ...sourceSystem.requestMessage,
            messageId: sourceSystem.requestMessage.messageId || '',
            type: SaveMessageRequestTypeEnum.BODY,
            properties: sourceSystem.requestMessage.properties?.map((property) => {
              const key = Object.keys(property)[0];
              const value = Object.values(property)[0];
              return { key: key, value: value, label: key, format: sourceSystem.requestMessage.messageType };
            }),
            messageFields: removeOnlyDisplayProps(sourceSystem.requestMessage.messageFields || [], true).map(
              (field) => {
                return {
                  ...field,
                  mask: convertBooleanString(field.mask),
                  encryption: convertBooleanString(field.encryption),
                  include: field.include?.resourceId,
                  fieldType: field.fieldType as SaveMessageFieldRequestFieldTypeEnum,
                };
              }
            ),
          },
          responseMessage: {
            ...sourceSystem.responseMessage,
            messageId: sourceSystem.responseMessage.messageId || '',
            type: SaveMessageRequestTypeEnum.BODY,
            properties: sourceSystem.responseMessage.properties?.map((property) => {
              const key = Object.keys(property)[0];
              const value = Object.values(property)[0];
              return { key: key, value: value, label: key, format: sourceSystem.requestMessage.messageType };
            }),
            messageFields: removeOnlyDisplayProps(sourceSystem.responseMessage.messageFields || [], true).map(
              (field) => {
                return {
                  ...field,
                  mask: convertBooleanString(field.mask),
                  encryption: convertBooleanString(field.encryption),
                  include: field.include?.resourceId,
                  fieldType: field.fieldType as SaveMessageFieldRequestFieldTypeEnum,
                };
              }
            ),
          },
        },
        targetSystem: {
          systemCode: targetSystem.code,
          propertyList: targetSystem.properties,
          requestMessage: {
            ...targetSystem.requestMessage,
            messageId: targetSystem.requestMessage.messageId || '',
            type: SaveMessageRequestTypeEnum.BODY,
            properties: targetSystem.requestMessage.properties?.map((property) => {
              const key = Object.keys(property)[0];
              const value = Object.values(property)[0];
              return { key: key, value: value, label: key, format: targetSystem.requestMessage.messageType };
            }),
            messageFields: removeOnlyDisplayProps(targetSystem.requestMessage.messageFields || [], true).map(
              (field) => {
                return {
                  ...field,
                  mask: convertBooleanString(field.mask),
                  encryption: convertBooleanString(field.encryption),
                  include: field.include?.resourceId,
                  fieldType: field.fieldType as SaveMessageFieldRequestFieldTypeEnum,
                };
              }
            ),
          },
          responseMessage: {
            ...targetSystem.responseMessage,
            messageId: targetSystem.responseMessage.messageId || '',
            type: SaveMessageRequestTypeEnum.BODY,
            properties: targetSystem.responseMessage.properties?.map((property) => {
              const key = Object.keys(property)[0];
              const value = Object.values(property)[0];
              return { key: key, value: value, label: key, format: targetSystem.requestMessage.messageType };
            }),
            messageFields: removeOnlyDisplayProps(targetSystem.responseMessage.messageFields || [], true).map(
              (field) => {
                return {
                  ...field,
                  mask: convertBooleanString(field.mask),
                  encryption: convertBooleanString(field.encryption),
                  include: field.include?.resourceId,
                  fieldType: field.fieldType as SaveMessageFieldRequestFieldTypeEnum,
                };
              }
            ),
          },
        },
      } as any);
    },
  });
};

export const useDeleteInterface = (): UseMutationResult<
  DeleteInterfaceDefinitionDataDto,
  DeleteInterfaceDefinitionErrorDto,
  { resourceId: number }
> => {
  return useMutation({
    mutationFn: (payload) => {
      const { resourceId } = payload;
      return interfaceApi.deleteInterfaceDefinition(resourceId);
    },
  });
};

export const useGetValidateInterfaceByResourceId = ({
  resourceId,
  onError,
  enabled = true,
}: {
  resourceId?: string;
  onError?: (err: Validate1ErrorDto) => void;
  enabled?: boolean;
}): UseQueryResult<Validate1DataDto, Validate1ErrorDto> => {
  return useQuery({
    queryKey: [queryKeys.getAll, resourceId],
    queryFn: () => {
      return interfaceApi.validate1(Number(resourceId));
    },
    onError,
    keepPreviousData: true,
    enabled: enabled,
  });
};
