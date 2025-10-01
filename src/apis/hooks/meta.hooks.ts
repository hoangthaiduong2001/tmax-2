import { useMutation, UseMutationResult, useQuery, UseQueryResult } from '@tanstack/react-query';

import {
  CheckMetaFieldDataDto,
  CheckMetaFieldErrorDto,
  CheckMetaFieldPayloadDto,
  GetMetaFieldDataDto,
  GetMetaFieldErrorDto,
  GetMetaFieldListByPhysicalNamesDataDto,
  GetMetaFieldListByPhysicalNamesErrorDto,
  GetMetaFieldListByPhysicalNamesPayloadDto,
  GetMetaFieldListDataDto,
  GetMetaFieldListErrorDto,
  GetMetaFieldListParamsDto,
} from '@/apis/generated/data-contracts';
import { Meta } from '@/apis/generated/Meta';
import { removeEmptyProperties } from '@/utils/helpers/format';

import httpClient from '@/config/httpClient';

const metaApi = new Meta(httpClient);

export const queryKeys = {
  getAll: 'getMetaList',
  getMetaByResourceId: 'getMetaByResourceId',
};

export const useGetMetaList = ({
  queryParams,
  onError,
  enabled,
}: {
  queryParams: GetMetaFieldListParamsDto;
  onError: (res: GetMetaFieldListErrorDto) => void;
  enabled?: boolean;
}): UseQueryResult<GetMetaFieldListDataDto, GetMetaFieldListErrorDto> => {
  return useQuery({
    queryKey: [queryKeys.getAll, queryParams],
    queryFn: () => {
      return metaApi.getMetaFieldList(removeEmptyProperties(queryParams));
    },
    enabled,
    onError,
  });
};

export const useGetMetaByResourceId = ({
  id,
  onError,
}: {
  id: number;
  onError?: (err: GetMetaFieldErrorDto) => void;
}): UseQueryResult<GetMetaFieldDataDto, GetMetaFieldErrorDto> => {
  return useQuery({
    queryKey: [queryKeys.getMetaByResourceId, id],
    queryFn: () => {
      return metaApi.getMetaField(id);
    },
    onError,
  });
};

export const useFillMetaData = (): UseMutationResult<
  GetMetaFieldListByPhysicalNamesDataDto,
  GetMetaFieldListByPhysicalNamesErrorDto,
  GetMetaFieldListByPhysicalNamesPayloadDto
> => {
  return useMutation({
    mutationFn: (payload) => {
      return metaApi.getMetaFieldListByPhysicalNames(payload);
    },
  });
};

export const useCheckMetaField = (): UseMutationResult<
  CheckMetaFieldDataDto,
  CheckMetaFieldErrorDto,
  CheckMetaFieldPayloadDto
> => {
  return useMutation({
    mutationFn: (payload) => {
      return metaApi.checkMetaField(payload);
    },
  });
};
