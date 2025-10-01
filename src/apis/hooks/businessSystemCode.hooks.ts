import { useQuery, UseQueryResult } from '@tanstack/react-query';

import { BusinessSystemCode } from '@/apis/generated/BusinessSystemCode';
import {
  GetBusinessSystemCodeDataDto,
  GetBusinessSystemCodeErrorDto,
  GetBusinessSystemCodeParamsDto,
  GetLowLevelBusinessSystemCodeDataDto,
  GetLowLevelBusinessSystemCodeErrorDto,
} from '@/apis/generated/data-contracts';
import { removeEmptyProperties } from '@/utils/helpers/format';

import httpClient from '@/config/httpClient';

const businessSystemCodeApi = new BusinessSystemCode(httpClient);

export const queryKeys = {
  getBusinessSystemCode: 'getBusinessSystemCode',
  getLowLevelBusinessSystemCode: 'getLowLevelBusinessSystemCode',
};

export const useGetBusinessSystemCode = ({
  query,
  onSuccess,
  onError,
  enabled,
}: {
  query: GetBusinessSystemCodeParamsDto;
  onSuccess?: (res: GetBusinessSystemCodeDataDto) => void;
  onError?: (err: GetBusinessSystemCodeErrorDto) => void;
  enabled?: boolean;
}): UseQueryResult<GetBusinessSystemCodeDataDto, GetBusinessSystemCodeErrorDto> => {
  return useQuery({
    queryKey: [queryKeys.getBusinessSystemCode, query],
    queryFn: () => {
      return businessSystemCodeApi.getBusinessSystemCode(removeEmptyProperties(query));
    },
    keepPreviousData: true,
    onSuccess,
    onError,
    enabled,
  });
};

export const useGetLowLevelBusinessSystemCode = ({
  code,
  onSuccess,
  onError,
  enabled = true,
}: {
  code: string;
  onSuccess?: (res: GetLowLevelBusinessSystemCodeDataDto) => void;
  onError: (res: GetLowLevelBusinessSystemCodeErrorDto) => void;
  enabled?: boolean;
}): UseQueryResult<GetLowLevelBusinessSystemCodeDataDto, GetLowLevelBusinessSystemCodeErrorDto> => {
  return useQuery({
    queryKey: [queryKeys.getLowLevelBusinessSystemCode, code],
    queryFn: () => {
      return businessSystemCodeApi.getLowLevelBusinessSystemCode(code);
    },
    keepPreviousData: true,
    enabled: !!code && enabled,
    onSuccess,
    onError,
  });
};
