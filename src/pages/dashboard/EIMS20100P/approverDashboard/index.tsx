import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { InfoOutlined, KeyboardArrowRight } from '@mui/icons-material';
import { Box, Grid, Paper, Stack, Tooltip, Typography } from '@mui/material';

import Loader from '@/components/atoms/loading';
import PageTitle from '@/components/molecules/pageTitle';
import Header from '@/components/organisms/header';
import ApprovalInquiry from '@/components/organisms/modals/EIMS30117M';
import DeployDetailModal from '@/components/organisms/modals/EIMS30124M';
import TableView from '@/components/organisms/table/tableView';

import { SortTypeEnum1Dto } from '@/apis/generated/data-contracts';
import { useGetDashboard } from '@/apis/hooks/dashboard.hook';
import { useGetInterfaceList } from '@/apis/hooks/interface.hooks';
import InterfaceStatisticsCard from '@/pages/dashboard/EIMS20100P/components/InterfaceStatisticsCard';
import {
  columnOptionsInterfaceAprrovalBase,
  dashboardBreadcrumb,
  queryParamsTable,
} from '@/pages/dashboard/EIMS20100P/const';
import { customStateColumnOptionInterface } from '@/pages/integrated-inquiry/EIMS60100P/utils';
import { paths } from '@/routes/paths';
import { Alert } from '@/utils/alert';
import { getRoute } from '@/utils/helpers/route';
import { useAuth } from '@/utils/hooks/useAuth';
import { useGetOptionsByCommonCode } from '@/utils/hooks/useGetOptionsByCommonCode';

import { PageContentWrapper } from '@/styled/components';
import { ECommonCodeByCode, IDialogBaseRef } from '@/types/common';

const ApproverDashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [deployResourceId, setDeployResourceId] = useState<number>(0);
  const deployErrorDetailModalRef = useRef<IDialogBaseRef>(null);
  const approvalInquiryModalRef = useRef<IDialogBaseRef>(null);

  const interfaceTypeOptions = useGetOptionsByCommonCode({ code: ECommonCodeByCode.INTERFACE_TYPE });
  const interfaceTypeValue = interfaceTypeOptions.map((item) => item.value);

  const columnOptionsInterfaceAprroval = customStateColumnOptionInterface(
    user,
    setDeployResourceId,
    columnOptionsInterfaceAprrovalBase,
    deployErrorDetailModalRef,
    undefined,
    approvalInquiryModalRef
  );

  const { data: interfaceData, isLoading } = useGetInterfaceList({
    queryParams: {
      ...queryParamsTable,
      sortType: SortTypeEnum1Dto.DESC,
      approver: user?.name,
    },
    onError: (res) => {
      Alert(res.message || 'Something went wrong', 'Severe');
    },
  });

  const { data: dashboadData } = useGetDashboard({
    onError: (res) => {
      Alert(res.message || 'Something went wrong', 'Severe');
    },
  });

  return (
    <>
      <Header>
        <PageTitle
          breadcrumbs={dashboardBreadcrumb}
          title="Dashboard"
          isShowBackIcon={false}
        />
      </Header>

      {isLoading ? (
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
            <Paper sx={{ padding: 5 }}>
              <Stack justifyContent="space-between">
                <Stack gap={2}>
                  <Typography variant="contentTitle">결재 인터페이스 현황</Typography>

                  <Tooltip
                    title="결재 승인자가 본인인, 최근 결재요청순으로 10개 노출"
                    placement="bottom-start"
                  >
                    <InfoOutlined
                      fontSize="small"
                      sx={{ alignSelf: 'center' }}
                    />
                  </Tooltip>
                </Stack>

                <Stack
                  gap={3}
                  onClick={() => navigate(paths.integratedInquiry.index)}
                  sx={{ cursor: 'pointer' }}
                  alignItems="center"
                >
                  <Typography
                    variant="base"
                    color={(theme) => theme.palette.neutralLight[500]}
                  >
                    더보기
                  </Typography>
                  <KeyboardArrowRight />
                </Stack>
              </Stack>

              <TableView
                tableName="ApprovalTable"
                primaryKey="No"
                rows={interfaceData?.content || []}
                columnOptions={columnOptionsInterfaceAprroval}
                onRowClick={(data) => {
                  navigate(
                    getRoute(paths.integratedInquiry.interfaceDetail, {
                      id: data.resourceId || '',
                    })
                  );
                }}
                showOrderNumber
                minHeight={400}
              />
            </Paper>
          </Box>

          {/* 30124 */}
          <DeployDetailModal
            resourceId={deployResourceId}
            modalRef={deployErrorDetailModalRef}
          />

          {/* 30117 */}
          <ApprovalInquiry
            modalRef={approvalInquiryModalRef}
            resourceId={deployResourceId}
          />
        </PageContentWrapper>
      )}
    </>
  );
};

export default ApproverDashboard;
