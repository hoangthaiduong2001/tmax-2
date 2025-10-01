import { useMutation, UseMutationResult, useQuery, useQueryClient, UseQueryResult } from '@tanstack/react-query';

import {
  CreateDeployServerDataDto,
  CreateDeployServerErrorDto,
  CreateDeploySystemRequestDto,
  DeleteDeployServerDataDto,
  DeleteDeployServerErrorDto,
  DeployServerPageQueryDto,
  ErrorResponseDto,
  GetDeployServerDataDto,
  GetDeployServerErrorDto,
  GetDeployServerListDataDto,
  GetDeployServerListErrorDto,
  GetInterfaceLatestHistoryDataDto,
  GetInterfaceLatestHistoryErrorDto,
  GetSuccessedHistoryByInterfaceResourceDataDto,
  PageQueryDto,
  UpdateDeployServerDataDto,
  UpdateDeployServerErrorDto,
  UpdateDeploySystemRequestDto,
} from '@/apis/generated/data-contracts';
import { DeploySystemManagement } from '@/apis/generated/DeploySystemManagement';
import { removeEmptyProperties } from '@/utils/helpers/format';

import httpClient from '@/config/httpClient';

const deployApi = new DeploySystemManagement(httpClient);

export const queryKeys = {
  getAll: 'getDeployServerList',
  getById: 'getDeployServerById',
  getErrorById: 'getErrorById',
};

export const useGetAllDeploySystemList = ({
  queryParams,
  onError,
  enabled = true,
}: {
  queryParams: DeployServerPageQueryDto;
  onError: (res: ErrorResponseDto) => void;
  enabled?: boolean;
}): UseQueryResult<GetDeployServerListDataDto, GetDeployServerListErrorDto> => {
  return useQuery({
    queryKey: [queryKeys.getAll, queryParams],
    queryFn: () => {
      return deployApi.getDeployServerList({ requestParams: removeEmptyProperties(queryParams) });
    },
    onError,
    enabled: enabled,
  });
};

export const useCreateDeploySystem = (): UseMutationResult<
  CreateDeployServerDataDto,
  CreateDeployServerErrorDto,
  CreateDeploySystemRequestDto,
  unknown
> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateDeploySystemRequestDto) => {
      return deployApi.createDeployServer(payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries([queryKeys.getAll]);
    },
  });
};

export const useGetDeploySystemByResourceId = ({
  resourceId,
  onError,
}: {
  resourceId: number;
  onError?: (err: GetDeployServerErrorDto) => void;
}): UseQueryResult<GetDeployServerDataDto, GetDeployServerErrorDto> => {
  return useQuery({
    queryKey: [queryKeys.getById, resourceId],
    queryFn: () => {
      return deployApi.getDeployServer(resourceId);
    },
    onError,
    enabled: !!resourceId,
  });
};

export const useUpdateDeploySystem = ({
  resourceId,
}: {
  resourceId: number;
}): UseMutationResult<UpdateDeployServerDataDto, UpdateDeployServerErrorDto, UpdateDeploySystemRequestDto> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: UpdateDeploySystemRequestDto) => {
      return deployApi.updateDeployServer(resourceId, payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries([queryKeys.getAll]);
      queryClient.invalidateQueries({
        queryKey: [queryKeys.getById, resourceId],
        exact: true,
      });
    },
  });
};

export const useDeleteDeployServer = (): UseMutationResult<
  DeleteDeployServerDataDto,
  DeleteDeployServerErrorDto,
  number
> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (resourceId: number) => {
      return deployApi.deleteDeployServer(resourceId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries([queryKeys.getAll]);
    },
  });
};

export const useGetDeployError = ({
  resourceId,
  onError,
  enabled = true,
}: {
  resourceId: number;
  onError?: (res: ErrorResponseDto) => void;
  enabled?: boolean;
}): UseQueryResult<GetInterfaceLatestHistoryDataDto, GetInterfaceLatestHistoryErrorDto> => {
  return useQuery({
    queryKey: [queryKeys.getErrorById, resourceId],
    queryFn: () => {
      return deployApi.getInterfaceLatestHistory(resourceId);
    },
    onError,
    enabled: enabled,
  });
};

export const useGetDeployHistoryByResourceId = ({
  resourceId,
  pageQuery,
  onError,
  enabled,
}: {
  resourceId: number;
  pageQuery: PageQueryDto;
  onError?: (res: ErrorResponseDto) => void;
  enabled: boolean;
}): UseQueryResult<GetSuccessedHistoryByInterfaceResourceDataDto> => {
  return useQuery({
    queryFn: () => {
      return deployApi.getSuccessedHistoryByInterfaceResource({ resourceId, pageQuery });
    },
    onError,
    enabled: !!resourceId && enabled,
  });
};
