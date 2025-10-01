import { useMutation, UseMutationResult, useQuery, useQueryClient, UseQueryResult } from '@tanstack/react-query';

import {
  CreateExtensionPropertyDataDto,
  CreateExtensionPropertyErrorDto,
  CreateExtensionPropertyRequestDto,
  DeleteExtensionPropertyDataDto,
  DeleteExtensionPropertyErrorDto,
  ExtensionPropertyPageQueryDto,
  GetExtensionPropertyByResourceIdDataDto,
  GetExtensionPropertyByResourceIdErrorDto,
  GetExtensionPropertyByTypeCombinationDataDto,
  GetExtensionPropertyByTypeCombinationErrorDto,
  GetExtensionPropertyByTypeCombinationParamsDto,
  GetExtensionPropertyListDataDto,
  GetExtensionPropertyListErrorDto,
  UpdateExtensionPropertyDataDto,
  UpdateExtensionPropertyErrorDto,
  UpdateExtensionPropertyRequestDto,
} from '@/apis/generated/data-contracts';
import { ExtensionProperty } from '@/apis/generated/ExtensionProperty';

import httpClient from '@/config/httpClient';

const extensionPropertyApi = new ExtensionProperty(httpClient);

export const queryKeys = {
  getAll: 'getExtensionPropertyList',
  getExtensionPropertyByResourceId: 'getExtensionPropertyByResourceId',
  useGetExtensionPropertyByTypeCombination: 'getExtensionPropertyByTypeCombination',
};

export const useDeleteExtensionProperty = (): UseMutationResult<
  DeleteExtensionPropertyDataDto,
  DeleteExtensionPropertyErrorDto,
  number
> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (resourceId: number) => {
      return extensionPropertyApi.deleteExtensionProperty(resourceId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries([queryKeys.getAll]);
    },
  });
};

export const useGetExtensionPropertyByResourceId = ({
  resourceId,
  onError,
}: {
  resourceId: number;
  onError?: (res: GetExtensionPropertyByResourceIdErrorDto) => void;
}): UseQueryResult<GetExtensionPropertyByResourceIdDataDto, GetExtensionPropertyByResourceIdErrorDto> => {
  return useQuery({
    queryKey: [queryKeys.getExtensionPropertyByResourceId, resourceId],
    queryFn: () => {
      return extensionPropertyApi.getExtensionPropertyByResourceId(resourceId);
    },
    onError,
  });
};

export const useGetExtensionPropertyList = ({
  queryParams,
  enabled = true,
}: {
  queryParams: ExtensionPropertyPageQueryDto;
  enabled?: boolean;
}): UseQueryResult<GetExtensionPropertyListDataDto, GetExtensionPropertyListErrorDto> => {
  return useQuery({
    queryKey: [queryKeys.getAll, queryParams],
    queryFn: () => {
      return extensionPropertyApi.getExtensionPropertyList({ requestParams: queryParams });
    },
    keepPreviousData: true,
    enabled,
  });
};

export const useCreateExtensionProperty = (): UseMutationResult<
  CreateExtensionPropertyDataDto,
  CreateExtensionPropertyErrorDto,
  CreateExtensionPropertyRequestDto
> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateExtensionPropertyRequestDto) => {
      return extensionPropertyApi.createExtensionProperty(payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries([queryKeys.getAll]);
    },
  });
};

export const useUpdateExtensionProperty = ({
  resourceId,
}: {
  resourceId: number;
}): UseMutationResult<
  UpdateExtensionPropertyDataDto,
  UpdateExtensionPropertyErrorDto,
  UpdateExtensionPropertyRequestDto
> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateExtensionPropertyRequestDto) => {
      return extensionPropertyApi.updateExtensionProperty(resourceId, payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries([queryKeys.getAll]);
      queryClient.invalidateQueries({
        queryKey: [queryKeys.getExtensionPropertyByResourceId, resourceId],
        exact: true,
      });
    },
  });
};

export const useGetExtensionPropertyByTypeCombination = ({
  query,
  enabled,
}: {
  query: GetExtensionPropertyByTypeCombinationParamsDto;
  enabled?: boolean;
}): UseQueryResult<GetExtensionPropertyByTypeCombinationDataDto, GetExtensionPropertyByTypeCombinationErrorDto> => {
  return useQuery({
    queryKey: [queryKeys.useGetExtensionPropertyByTypeCombination, query],
    queryFn: () => {
      return extensionPropertyApi.getExtensionPropertyByTypeCombination(query);
    },
    enabled,
  });
};
