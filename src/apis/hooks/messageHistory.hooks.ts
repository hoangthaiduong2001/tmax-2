import { useMutation, UseMutationResult, useQuery, UseQueryResult } from '@tanstack/react-query';

import {
  ErrorResponseDto,
  FindWithPageQueryDataDto,
  FindWithPageQueryErrorDto,
  FindWithPageQueryParamsDto,
} from '@/apis/generated/data-contracts';
import { MessageHistory } from '@/apis/generated/MessageHistory';

import httpClient from '@/config/httpClient';

const messageHistoryApi = new MessageHistory(httpClient);

export const queryKeys = {
  getListHistory: 'getListHistory',
};

export const useFindWithPageQuery = ({
  queryParams,
  enabled,
}: {
  queryParams: FindWithPageQueryParamsDto;
  enabled: boolean;
}): UseQueryResult<FindWithPageQueryDataDto, FindWithPageQueryErrorDto> => {
  return useQuery({
    queryKey: [queryKeys.getListHistory, queryParams],
    queryFn: () => {
      return messageHistoryApi.findWithPageQuery(queryParams);
    },
    enabled,
  });
};

export const useRollback = (): UseMutationResult<any, ErrorResponseDto, number, unknown> => {
  return useMutation({
    mutationFn: (resourceId: number) => {
      return messageHistoryApi.rollback(resourceId);
    },
  });
};
