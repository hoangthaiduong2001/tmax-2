import { useNavigate } from 'react-router-dom';

import { InfoOutlined, KeyboardArrowRight } from '@mui/icons-material';
import { Paper, Stack, Tooltip, Typography } from '@mui/material';

import TableView from '@/components/organisms/table/tableView';

import { MessageInfoDto, MessageInfoStateEnum, UserRoleEnum } from '@/apis/generated/data-contracts';
import { columnOptionsMessage } from '@/pages/dashboard/EIMS20100P/const';
import { EMyJobInquiryParamsEnum, stateDefaultValuesList } from '@/pages/integrated-inquiry/EIMS60100P/const';
import { paths } from '@/routes/paths';
import { getRoute } from '@/utils/helpers/route';
import { useAuth } from '@/utils/hooks/useAuth';

const MessageStatusCard = ({ data }: { data: MessageInfoDto[] }) => {
  const { user } = useAuth();
  const role = user?.role;
  const navigate = useNavigate();

  const handleClickSeeMore = () => {
    const newQueryParams = {
      [EMyJobInquiryParamsEnum.divisionType]: 'message',
      [EMyJobInquiryParamsEnum.states]: stateDefaultValuesList.message,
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
            {role === UserRoleEnum.ROLE_ADMIN ? ' 전체 메시지 현황' : '나의 메시지 현황'}
          </Typography>

          <Tooltip
            title="최근 작성일자순으로 10개 노출"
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

      <TableView<MessageInfoDto>
        tableName="PaymentInterfaceTable"
        primaryKey="No"
        rows={data}
        columnOptions={columnOptionsMessage}
        onRowClick={(data) => {
          navigate(
            getRoute(
              data.state === MessageInfoStateEnum.SAVED
                ? paths.integratedInquiry.messageEdit
                : paths.integratedInquiry.messageDetail,
              {
                id: data.resourceId || '',
              }
            )
          );
        }}
        showOrderNumber
        minHeight={400}
      />
    </Paper>
  );
};

export default MessageStatusCard;
