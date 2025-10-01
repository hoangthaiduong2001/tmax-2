import { useNavigate } from 'react-router-dom';

import { Box, Divider, Stack, Typography } from '@mui/material';

import { InterfaceStatisticsDto, UserRoleEnum } from '@/apis/generated/data-contracts';
import ChartLegend from '@/pages/dashboard/EIMS20100P/components/ChartLegend';
import { InterfaceStatisticsCardWrapper } from '@/pages/dashboard/EIMS20100P/components/styled';
import { EMyJobInquiryParamsEnum } from '@/pages/integrated-inquiry/EIMS60100P/const';
import { paths } from '@/routes/paths';
import { useAuth } from '@/utils/hooks/useAuth';

import ChartLegendApprover from './ChartLegendApprover';

const InterfaceStatisticsCard = ({ data }: { data: InterfaceStatisticsDto }) => {
  const { user } = useAuth();
  const role = user?.role;
  const navigate = useNavigate();

  const handleClickInterfaceType = () => {
    const newQueryParams = {
      [EMyJobInquiryParamsEnum.divisionType]: 'interface',
      [EMyJobInquiryParamsEnum.category]: `${data?.interfaceType}`,
    };

    navigate(paths.integratedInquiry.index, {
      state: {
        queryParams: newQueryParams,
      },
    });
  };

  const handleClickInterfaceState = (state: string[]) => {
    const newQueryParams = {
      [EMyJobInquiryParamsEnum.divisionType]: 'interface',
      [EMyJobInquiryParamsEnum.category]: `${data?.interfaceType}`,
      [EMyJobInquiryParamsEnum.states]: state,
    };
    navigate(paths.integratedInquiry.index, {
      state: {
        queryParams: newQueryParams,
      },
    });
  };

  return (
    <InterfaceStatisticsCardWrapper>
      <Stack
        gap={4}
        divider={
          <Divider
            orientation="vertical"
            flexItem
          />
        }
      >
        <Typography
          variant="contentTitle"
          width="80px"
        >
          인터페이스
        </Typography>
        <Typography
          variant="contentTitle"
          color="secondary"
          sx={{ cursor: 'pointer', overflow: 'clip' }}
          onClick={handleClickInterfaceType}
        >
          {data?.interfaceType}
        </Typography>
      </Stack>

      <Box>
        <Stack
          alignItems="center"
          justifyContent="center"
          gap={3}
        >
          <Typography variant="contentTitle">전체</Typography>
          <Typography variant="contentTitle">{data.total || 0}</Typography>
        </Stack>

        {role === UserRoleEnum.ROLE_APPROVAL_MANAGER ? (
          <ChartLegendApprover
            data={data}
            onNavigate={handleClickInterfaceState}
          />
        ) : (
          <ChartLegend
            data={data}
            onNavigate={handleClickInterfaceState}
          />
        )}
      </Box>
    </InterfaceStatisticsCardWrapper>
  );
};

export default InterfaceStatisticsCard;
