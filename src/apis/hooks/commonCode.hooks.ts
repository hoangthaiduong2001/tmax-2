import { useMutation, UseMutationResult, useQuery, useQueryClient, UseQueryResult } from '@tanstack/react-query';

import { CommonCode } from '@/apis/generated/CommonCode';
import {
  CommonCodePageQueryDto,
  CreateCommonCodeDataDto,
  CreateCommonCodeErrorDto,
  CreateCommonCodeRequestDto,
  DeleteCommonCodeDataDto,
  DeleteCommonCodeErrorDto,
  GetCommonCodeByCodeDataDto,
  GetCommonCodeByCodeErrorDto,
  GetCommonCodeByResourceIdDataDto,
  GetCommonCodeByResourceIdErrorDto,
  GetCommonCodeListDataDto,
  GetCommonCodeListErrorDto,
  UpdateCommonCodeDataDto,
  UpdateCommonCodeErrorDto,
  UpdateCommonCodeRequestDto,
} from '@/apis/generated/data-contracts';
import { removeEmptyProperties } from '@/utils/helpers/format';

import httpClient from '@/config/httpClient';

export const commonCodeApi = new CommonCode(httpClient);

export const queryKeys = {
  getAll: 'getCommonCodeList',
  getCommonCodeByCode: 'getCommonCodeByCode',
  getCommonCodeByResourceId: 'getCommonCodeByResourceId',
};

export const useDeleteCommonCode = (): UseMutationResult<DeleteCommonCodeDataDto, DeleteCommonCodeErrorDto, number> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (resourceId: number) => {
      return commonCodeApi.deleteCommonCode(resourceId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries([queryKeys.getAll]);
    },
  });
};

export const useGetCommonCodeByResourceId = ({
  resourceId,
  onError,
  enabled,
}: {
  resourceId: number;
  onError?: (res: GetCommonCodeByResourceIdErrorDto) => void;
  enabled?: boolean;
}): UseQueryResult<GetCommonCodeByResourceIdDataDto, GetCommonCodeByResourceIdErrorDto> => {
  return useQuery({
    queryKey: [queryKeys.getCommonCodeByResourceId, resourceId],
    queryFn: () => {
      return commonCodeApi.getCommonCodeByResourceId(resourceId);
    },
    onError,
    enabled,
  });
};

export const useGetCommonCodeList = ({
  queryParams,
  onError,
  enabled,
}: {
  queryParams: CommonCodePageQueryDto;
  onError: (res: GetCommonCodeListErrorDto) => void;
  enabled?: boolean;
}): UseQueryResult<GetCommonCodeListDataDto, GetCommonCodeListErrorDto> => {
  return useQuery({
    queryKey: [queryKeys.getAll, queryParams],
    queryFn: () => {
      return commonCodeApi.getCommonCodeList({ requestParams: removeEmptyProperties(queryParams) });
    },
    onError: (res: GetCommonCodeListErrorDto) => {
      onError(res);
    },
    keepPreviousData: true,
    enabled: enabled,
  });
};

export const useGetCommonCodeByCode = ({
  code,
  onError,
  enabled,
  onSuccess,
}: {
  code: string;
  enabled?: boolean;
  onError?: (res: GetCommonCodeByCodeErrorDto) => void;
  onSuccess?: (res: GetCommonCodeByCodeDataDto) => void;
}): UseQueryResult<GetCommonCodeByCodeDataDto, GetCommonCodeByCodeErrorDto> => {
  return useQuery({
    queryKey: [queryKeys.getCommonCodeByCode, code],
    queryFn: () => {
      return commonCodeApi.getCommonCodeByCode(code);
    },
    enabled,
    onError,
    onSuccess,
  });
};

export const useCreateCommonCode = (): UseMutationResult<
  CreateCommonCodeDataDto,
  CreateCommonCodeErrorDto,
  CreateCommonCodeRequestDto,
  unknown
> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateCommonCodeRequestDto) => {
      return commonCodeApi.createCommonCode(payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries([queryKeys.getAll]);
    },
  });
};

export const useUpdateCommonCode = ({
  resourceId,
}: {
  resourceId: number;
}): UseMutationResult<UpdateCommonCodeDataDto, UpdateCommonCodeErrorDto, UpdateCommonCodeRequestDto> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateCommonCodeRequestDto) => {
      return commonCodeApi.updateCommonCode(resourceId, payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries([queryKeys.getAll]);
      queryClient.invalidateQueries({
        queryKey: [queryKeys.getCommonCodeByResourceId, resourceId],
        exact: true,
      });
    },
  });
};
