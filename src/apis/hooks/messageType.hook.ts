import { useMutation, UseMutationResult, useQuery, useQueryClient, UseQueryResult } from '@tanstack/react-query';

import {
  CreateMessageTypeDataDto,
  CreateMessageTypeErrorDto,
  CreateMessageTypeRequestDto,
  ErrorResponseDto,
  GetMessageTypeByCodeDataDto,
  GetMessageTypeByCodeErrorDto,
  GetMessageTypeByResourceIdDataDto,
  GetMessageTypeByResourceIdErrorDto,
  GetMessageTypeCodeListDataDto,
  GetMessageTypeCodeListErrorDto,
  GetMessageTypeInfoListDataDto,
  GetMessageTypeInfoListErrorDto,
  MessageTypeDto,
  MessageTypePageQueryDto,
} from '@/apis/generated/data-contracts';
import { MessageType } from '@/apis/generated/MessageType';
import { TEditExMessageManagePayload } from '@/pages/foundation-data-manage/EIMS85107P/types';
import { removeEmptyProperties } from '@/utils/helpers/format';

import httpClient from '@/config/httpClient';

const messageTypeApi = new MessageType(httpClient);

export const queryKeys = {
  getAll: 'getMessageTypeList',
  getMessageTypeByCode: 'getMessageTypeByCode',
  getDetail: 'getMessageTypeByResourceId',
  getMessageTypeCodeList: 'getMessageTypeCodeList',
};

export const useGetMessageTypeList = ({
  queryParams,
  enabled = true,
}: {
  queryParams: MessageTypePageQueryDto;
  enabled?: boolean;
}): UseQueryResult<GetMessageTypeInfoListDataDto, GetMessageTypeInfoListErrorDto> => {
  return useQuery({
    queryKey: [queryKeys.getAll, queryParams],
    queryFn: () => {
      return messageTypeApi.getMessageTypeInfoList({ requestParams: removeEmptyProperties(queryParams) });
    },
    keepPreviousData: true,
    enabled,
  });
};

export const useGetMessageTypeByCode = ({
  code,
}: {
  code: string;
}): UseQueryResult<GetMessageTypeByCodeDataDto, GetMessageTypeByCodeErrorDto> => {
  return useQuery({
    queryKey: [queryKeys.getMessageTypeByCode, code],
    queryFn: () => {
      return messageTypeApi.getMessageTypeByCode(code);
    },
    enabled: !!code && code !== 'NOT',
  });
};

export const useCreateMessageType = (): UseMutationResult<
  CreateMessageTypeDataDto,
  CreateMessageTypeErrorDto,
  CreateMessageTypeRequestDto,
  unknown
> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateMessageTypeRequestDto) => {
      return messageTypeApi.createMessageType(payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries([queryKeys.getAll]);
    },
  });
};

export const useGetMessageTypeByResourceId = ({
  id,
  onError,
  onSuccess,
}: {
  id: number;
  onError?: (error: ErrorResponseDto) => void;
  onSuccess?: (res: GetMessageTypeByResourceIdDataDto) => void;
}): UseQueryResult<GetMessageTypeByResourceIdDataDto, GetMessageTypeByResourceIdErrorDto> => {
  return useQuery({
    queryKey: [queryKeys.getDetail, id],
    queryFn: () => {
      return messageTypeApi.getMessageTypeByResourceId(id);
    },
    onError,
    onSuccess,
  });
};

export const useUpdateMessageType = (): UseMutationResult<
  MessageTypeDto,
  ErrorResponseDto,
  TEditExMessageManagePayload
> => {
  return useMutation({
    mutationFn: ({ resourceId, data }: TEditExMessageManagePayload) => {
      return messageTypeApi.updateMessageType(resourceId, data);
    },
  });
};

export const useDeleteMessageType = (): UseMutationResult<object, ErrorResponseDto, number, unknown> => {
  return useMutation({
    mutationFn: (resourceId: number) => {
      return messageTypeApi.deleteMessageType(resourceId);
    },
  });
};

export const useGetMessageTypeCodeList = ({
  onError,
  enabled,
  onSuccess,
}: {
  enabled?: boolean;
  onError?: (res: GetMessageTypeCodeListErrorDto) => void;
  onSuccess?: (res: GetMessageTypeCodeListDataDto) => void;
}): UseQueryResult<GetMessageTypeCodeListDataDto, GetMessageTypeCodeListErrorDto> => {
  return useQuery({
    queryKey: [queryKeys.getMessageTypeCodeList],
    queryFn: () => {
      return messageTypeApi.getMessageTypeCodeList();
    },
    enabled,
    onError,
    onSuccess,
  });
};
