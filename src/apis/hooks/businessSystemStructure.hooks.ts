import { useMutation, UseMutationResult, useQuery, useQueryClient, UseQueryResult } from '@tanstack/react-query';

import { BusinessSystemStructure } from '@/apis/generated/BusinessSystemStructure';
import {
  ComposeBusinessSystemStructureDataDto,
  ComposeBusinessSystemStructureErrorDto,
  ComposeBusinessSystemStructureRequestDto,
  GetBusinessSystemStructureDataDto,
  GetBusinessSystemStructureErrorDto,
} from '@/apis/generated/data-contracts';

import httpClient from '@/config/httpClient';

const businessSystemStructureApi = new BusinessSystemStructure(httpClient);

export const queryKeys = {
  getBusinessSystemStructure: 'getBusinessSystemStructure',
};

export const useGetBusinessSystemStructure = ({
  onError,
  enabled,
}: {
  onError: (res: GetBusinessSystemStructureErrorDto) => void;
  enabled?: boolean;
}): UseQueryResult<GetBusinessSystemStructureDataDto, GetBusinessSystemStructureErrorDto> => {
  return useQuery({
    queryKey: [queryKeys.getBusinessSystemStructure],
    queryFn: () => {
      return businessSystemStructureApi.getBusinessSystemStructure();
    },
    keepPreviousData: true,
    enabled,
    onError,
  });
};

export const useComposeBusinessSystemStructure = (): UseMutationResult<
  ComposeBusinessSystemStructureDataDto,
  ComposeBusinessSystemStructureErrorDto,
  ComposeBusinessSystemStructureRequestDto
> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: ComposeBusinessSystemStructureRequestDto) => {
      return businessSystemStructureApi.composeBusinessSystemStructure(payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries([queryKeys.getBusinessSystemStructure]);
    },
  });
};
