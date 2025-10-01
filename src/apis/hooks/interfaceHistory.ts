import { useMutation, UseMutationResult, useQuery, useQueryClient, UseQueryResult } from '@tanstack/react-query';

import {
  FindWithPageQuery1DataDto,
  FindWithPageQuery1ErrorDto,
  GetInterfaceDefinitionListErrorDto,
  InterfaceDefinitionHistoryPageQueryDto,
  Rollback1DataDto,
  Rollback1ErrorDto,
} from '@/apis/generated/data-contracts';
import { InterfaceDefinitionHistoryController } from '@/apis/generated/InterfaceDefinitionHistoryController';

import httpClient from '@/config/httpClient';

export const queryKeys = {
  getAll: 'getInterfaceHistoryList',
  getDetail: 'getInterfaceHistoryDetail',
};

const interfaceHistoryApi = new InterfaceDefinitionHistoryController(httpClient);

export const useGetInterfaceHistoryList = ({
  queryParams,
  onError,
  enabled = true,
}: {
  queryParams: InterfaceDefinitionHistoryPageQueryDto;
  onError: (res: GetInterfaceDefinitionListErrorDto) => void;
  enabled?: boolean;
}): UseQueryResult<FindWithPageQuery1DataDto, FindWithPageQuery1ErrorDto> => {
  return useQuery({
    queryKey: [queryKeys.getAll, queryParams],
    queryFn: () => {
      return interfaceHistoryApi.findWithPageQuery1({ requestParams: queryParams });
    },
    keepPreviousData: true,
    enabled,
    onError,
  });
};

export const useRollbackInterface = (): UseMutationResult<Rollback1DataDto, Rollback1ErrorDto, number> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: number) => {
      return interfaceHistoryApi.rollback1(payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries([queryKeys.getAll]);
    },
  });
};
