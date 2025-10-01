import { useQuery, UseQueryResult } from '@tanstack/react-query';

import { DashboardController } from '@/apis/generated/DashboardController';
import { GetInterfaceStatisticDataDto, GetInterfaceStatisticErrorDto } from '@/apis/generated/data-contracts';

import httpClient from '@/config/httpClient';

const dashboardApi = new DashboardController(httpClient);

export const queryKeys = {
  getInterfaceStatistic: 'getInterfaceStatistic',
};

export const useGetDashboard = ({
  onError,
}: {
  onError: (res: GetInterfaceStatisticErrorDto) => void;
}): UseQueryResult<GetInterfaceStatisticDataDto, GetInterfaceStatisticErrorDto> => {
  return useQuery({
    queryKey: [queryKeys.getInterfaceStatistic],
    queryFn: () => {
      return dashboardApi.getInterfaceStatistic();
    },
    onError,
  });
};
