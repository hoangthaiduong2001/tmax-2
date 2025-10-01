import { Box, Grid } from '@mui/material';

import Loader from '@/components/atoms/loading';
import PageTitle from '@/components/molecules/pageTitle';
import Header from '@/components/organisms/header';

import { SortTypeEnum1Dto, StateListEnum } from '@/apis/generated/data-contracts';
import { useGetDashboard } from '@/apis/hooks/dashboard.hook';
import { useGetInterfaceList } from '@/apis/hooks/interface.hooks';
import { useGetMessageList } from '@/apis/hooks/message.hooks';
import InterfaceErrorStatusCard from '@/pages/dashboard/EIMS20100P/components/InterfaceErrorStatusCard';
import InterfaceStatisticsCard from '@/pages/dashboard/EIMS20100P/components/InterfaceStatisticsCard';
import InterfaceStatusCard from '@/pages/dashboard/EIMS20100P/components/InterfaceStatusCard';
import MessageStatusCard from '@/pages/dashboard/EIMS20100P/components/MessageStatusCard';
import { dashboardBreadcrumb, queryParamsTable } from '@/pages/dashboard/EIMS20100P/const';
import { Alert } from '@/utils/alert';
import { useAuth } from '@/utils/hooks/useAuth';
import { useGetOptionsByCommonCode } from '@/utils/hooks/useGetOptionsByCommonCode';

import { PageContentWrapper } from '@/styled/components';
import { ECommonCodeByCode } from '@/types/common';

const UserDashboard = () => {
  const { user } = useAuth();

  const interfaceTypeOptions = useGetOptionsByCommonCode({ code: ECommonCodeByCode.INTERFACE_TYPE });
  const interfaceTypeValue = interfaceTypeOptions.map((item) => item.value);

  const { data: messageData, isLoading: messageLoading } = useGetMessageList({
    queryParams: {
      ...queryParamsTable,
      creator: user?.name,
    },
    onError: (res) => {
      Alert(res.message || 'Something went wrong', 'Severe');
    },
  });

  const {
    data: interfaceData,
    isFetching: interfaceFetching,
    refetch: interfaceRefetch,
  } = useGetInterfaceList({
    queryParams: {
      ...queryParamsTable,
      creator: user?.name,
      sortType: SortTypeEnum1Dto.DESC,
    },
    onError: (res) => {
      Alert(res.message || 'Something went wrong', 'Severe');
    },
  });

  const { data: interfaceErrorData, isLoading: interfaceErrorLoading } = useGetInterfaceList({
    queryParams: {
      ...queryParamsTable,
      creator: user?.name,
      stateList: [StateListEnum.DEPLOY_ERROR],
      sortType: SortTypeEnum1Dto.DESC,
    },
    onError: (res) => {
      Alert(res.message || 'Something went wrong', 'Severe');
    },
  });

  const { data: dashboadData, isLoading: dashboardLoading } = useGetDashboard({
    onError: (res) => {
      Alert(res.message || 'Something went wrong', 'Severe');
    },
  });

  const isLoadingPage = messageLoading || interfaceFetching || interfaceErrorLoading || dashboardLoading;

  return (
    <>
      <Header>
        <PageTitle
          breadcrumbs={dashboardBreadcrumb}
          title="Dashboard"
          isShowBackIcon={false}
        />
      </Header>
      {isLoadingPage ? (
        <Loader isFullScreen />
      ) : (
        <PageContentWrapper>
          <Grid
            container
            spacing={4}
          >
            {dashboadData?.map(
              (item, idx) =>
                interfaceTypeValue.includes(item.interfaceType as string) && (
                  <Grid
                    key={idx}
                    item
                    xs={4}
                  >
                    <InterfaceStatisticsCard data={item} />
                  </Grid>
                )
            )}
          </Grid>

          <Box paddingTop={6}>
            <Grid
              container
              spacing={4}
            >
              <Grid
                item
                xs={4}
              >
                <MessageStatusCard data={messageData?.content || []} />
              </Grid>

              <Grid
                item
                xs={4}
              >
                <InterfaceStatusCard
                  data={interfaceData?.content || []}
                  refetch={interfaceRefetch}
                />
              </Grid>

              <Grid
                item
                xs={4}
              >
                <InterfaceErrorStatusCard data={interfaceErrorData?.content || []} />
              </Grid>
            </Grid>
          </Box>
        </PageContentWrapper>
      )}
    </>
  );
};

export default UserDashboard;
