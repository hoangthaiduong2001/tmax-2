import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { InfoOutlined, KeyboardArrowRight } from '@mui/icons-material';
import { Paper, Stack, Tooltip, Typography } from '@mui/material';

import DeployDetailModal from '@/components/organisms/modals/EIMS30124M';
import TableView from '@/components/organisms/table/tableView';

import {
  InterfaceDefinitionInfoDto,
  InterfaceDefinitionInfoStateEnum,
  UserRoleEnum,
} from '@/apis/generated/data-contracts';
import { columnOptionsErrorBase } from '@/pages/dashboard/EIMS20100P/const';
import { EMyJobInquiryParamsEnum } from '@/pages/integrated-inquiry/EIMS60100P/const';
import { customStateColumnOptionInterface } from '@/pages/integrated-inquiry/EIMS60100P/utils';
import { paths } from '@/routes/paths';
import { getRoute } from '@/utils/helpers/route';
import { useAuth } from '@/utils/hooks/useAuth';

import { IDialogBaseRef } from '@/types/common';

const InterfaceErrorStatusCard = ({ data }: { data: InterfaceDefinitionInfoDto[] }) => {
  const { user } = useAuth();
  const role = user?.role;
  const navigate = useNavigate();

  const [deployResourceId, setDeployResourceId] = useState<number>(0);

  const deployErrorDetailModalRef = useRef<IDialogBaseRef>(null);

  const handleClickSeeMore = () => {
    const newQueryParams = {
      [EMyJobInquiryParamsEnum.divisionType]: 'interface',
      [EMyJobInquiryParamsEnum.states]: InterfaceDefinitionInfoStateEnum.DEPLOY_ERROR,
    };
    navigate(paths.integratedInquiry.index, {
      state: {
        queryParams: newQueryParams,
      },
    });
  };

  const columnOptionsError = customStateColumnOptionInterface(
    user,
    setDeployResourceId,
    columnOptionsErrorBase,
    deployErrorDetailModalRef
  );

  return (
    <>
      <Paper sx={{ padding: 5 }}>
        <Stack
          justifyContent="space-between"
          sx={{ paddingBottom: 5 }}
        >
          <Stack gap={2}>
            <Typography variant="contentTitle">
              {role === UserRoleEnum.ROLE_ADMIN ? '전체 인터페이스 오류현황' : '인터페이스 오류현황'}
            </Typography>

            <Tooltip
              title="상태가 오류인 최근 작성일자순으로 10개 노출"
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
            onClick={handleClickSeeMore}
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

        <TableView<InterfaceDefinitionInfoDto>
          tableName="InterfaceErrorStatusTable"
          primaryKey="No"
          rows={data}
          columnOptions={columnOptionsError}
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
      <DeployDetailModal
        resourceId={deployResourceId}
        modalRef={deployErrorDetailModalRef}
      />
    </>
  );
};

export default InterfaceErrorStatusCard;
