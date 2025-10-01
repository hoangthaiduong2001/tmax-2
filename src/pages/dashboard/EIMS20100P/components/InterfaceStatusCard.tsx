import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { InfoOutlined, KeyboardArrowRight } from '@mui/icons-material';
import { Paper, Stack, Tooltip, Typography } from '@mui/material';

import ApprovalInquiry from '@/components/organisms/modals/EIMS30117M';
import ApprovalInquiryRejected from '@/components/organisms/modals/EIMS30118M';
import DeployDetailModal from '@/components/organisms/modals/EIMS30124M';
import TableView from '@/components/organisms/table/tableView';

import {
  InterfaceDefinitionInfoDto,
  InterfaceDefinitionInfoStateEnum,
  UserRoleEnum,
} from '@/apis/generated/data-contracts';
import { columnOptionsInterfaceBase } from '@/pages/dashboard/EIMS20100P/const';
import { EMyJobInquiryParamsEnum, stateDefaultValuesList } from '@/pages/integrated-inquiry/EIMS60100P/const';
import { customStateColumnOptionInterface } from '@/pages/integrated-inquiry/EIMS60100P/utils';
import { paths } from '@/routes/paths';
import { getRoute } from '@/utils/helpers/route';
import { useAuth } from '@/utils/hooks/useAuth';

import { IDialogBaseRef } from '@/types/common';

const InterfaceStatusCard = ({ data, refetch }: { data: InterfaceDefinitionInfoDto[]; refetch: () => void }) => {
  const { user } = useAuth();
  const role = user?.role;
  const navigate = useNavigate();

  const deployErrorDetailModalRef = useRef<IDialogBaseRef>(null);
  const [deployResourceId, setDeployResourceId] = useState<number>(0);
  const approvalInquiryRejectedModalRef = useRef<IDialogBaseRef>(null);
  const approvalInquiryModalRef = useRef<IDialogBaseRef>(null);

  const columnOptionsInterface = customStateColumnOptionInterface(
    user,
    setDeployResourceId,
    columnOptionsInterfaceBase,
    deployErrorDetailModalRef,
    approvalInquiryRejectedModalRef,
    approvalInquiryModalRef
  );

  const handleClickSeeMore = () => {
    const newQueryParams = {
      [EMyJobInquiryParamsEnum.divisionType]: 'interface',
      [EMyJobInquiryParamsEnum.states]: stateDefaultValuesList.interface,
    };
    navigate(paths.integratedInquiry.index, {
      state: {
        queryParams: newQueryParams,
      },
    });
  };

  return (
    <Paper sx={{ padding: 5 }}>
      <Stack
        justifyContent="space-between"
        sx={{ paddingBottom: 5 }}
      >
        <Stack gap={2}>
          <Typography variant="contentTitle">
            {role === UserRoleEnum.ROLE_ADMIN ? '전체 인터페이스 현황' : '나의 인터페이스 현황'}
          </Typography>

          <Tooltip
            title="최근 진행상태가 변경된순으로 10개 노출"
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
        tableName="InterfaceStatusTable"
        primaryKey="No"
        rows={data}
        columnOptions={columnOptionsInterface}
        onRowClick={(data) => {
          data.state !== InterfaceDefinitionInfoStateEnum.DELETED &&
            navigate(
              getRoute(
                data.state === InterfaceDefinitionInfoStateEnum.SAVED
                  ? paths.integratedInquiry.interfaceEdit
                  : paths.integratedInquiry.interfaceDetail,
                { id: data.resourceId }
              )
            );
        }}
        showOrderNumber
        minHeight={400}
      />

      <DeployDetailModal
        resourceId={deployResourceId || 0}
        modalRef={deployErrorDetailModalRef}
      />

      <ApprovalInquiry
        modalRef={approvalInquiryModalRef}
        resourceId={deployResourceId}
      />

      <ApprovalInquiryRejected
        modalRef={approvalInquiryRejectedModalRef}
        interfaceResourceId={deployResourceId}
        onReAssignSuccess={() => {
          refetch();
        }}
      />
    </Paper>
  );
};

export default InterfaceStatusCard;
