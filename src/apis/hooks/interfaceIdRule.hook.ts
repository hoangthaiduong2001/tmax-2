import { useMutation, UseMutationResult, useQuery, UseQueryResult } from '@tanstack/react-query';

import {
  ErrorResponseDto,
  GetInterfaceIdRuleDataDto,
  InterfaceIdRuleDto,
  SaveInterfaceIdRuleRequestDto,
} from '@/apis/generated/data-contracts';
import { InterfaceIdRuleController } from '@/apis/generated/InterfaceIdRuleController';

import httpClient from '@/config/httpClient';

export const queryKeys = {
  getInterfaceIdRule: 'getInterfaceIdRule',
};

const interfaceIdRuleApi = new InterfaceIdRuleController(httpClient);

export const useGetInterfaceIdRule = ({
  interfaceType,
  onError,
  onSuccess,
}: {
  interfaceType: string;
  onError: (error: ErrorResponseDto) => void;
  onSuccess?: (data: GetInterfaceIdRuleDataDto) => void;
}): UseQueryResult<GetInterfaceIdRuleDataDto, ErrorResponseDto> => {
  return useQuery({
    queryKey: [queryKeys.getInterfaceIdRule, interfaceType],
    queryFn: () => {
      return interfaceIdRuleApi.getInterfaceIdRule(interfaceType);
    },
    enabled: !!interfaceType,
    onError,
    onSuccess,
  });
};

export const useSaveInterfaceIdRule = (): UseMutationResult<
  InterfaceIdRuleDto,
  ErrorResponseDto,
  SaveInterfaceIdRuleRequestDto
> => {
  return useMutation({
    mutationFn: (payload: SaveInterfaceIdRuleRequestDto) => {
      return interfaceIdRuleApi.saveInterfaceIdRule(payload);
    },
  });
};
