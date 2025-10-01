import { Box, Typography } from '@mui/material';

import MessageReviewModalTable from '@/components/organisms/modals/EIMS30108M/components/MessageReviewModalTable';

import { MessageDetailDto, MessageDto } from '@/apis/generated/data-contracts';

import theme from '@/theme';

const MessageDetailTabView = ({
  type = 'request',
  interfaceSourceSystem,
  interfaceTargetSystem,
}: {
  type?: 'request' | 'response';
  interfaceSourceSystem?: MessageDetailDto;
  interfaceTargetSystem?: MessageDetailDto;
}) => {
  const {
    commonMessages: sourceCommonMessages,
    parentMessages: sourceTopMessages,
    messageFields: sourceMessageDetail,
  } = interfaceSourceSystem || {};

  const {
    commonMessages: targetCommonMessages,
    parentMessages: targetTopMessages,
    messageFields: targetMessageDetail,
  } = interfaceTargetSystem || {};

  const sourceCommonMessageFields = (sourceCommonMessages as MessageDto[])?.[0]?.messageFields || [];
  const targetCommonMessagesFields = (targetCommonMessages as MessageDto[])?.[0]?.messageFields || [];
  const sourceTopMessagesFields = (sourceTopMessages as MessageDto[])?.[0]?.messageFields || [];
  const targetTopMessagesFields = (targetTopMessages as MessageDto[])?.[0]?.messageFields || [];

  return (
    <Box
      display="grid"
      gridTemplateColumns="1fr 1fr"
      gap={5}
      paddingTop={5}
      position="relative"
    >
      <Box
        padding="7px 16px"
        bgcolor={theme.palette.neutralLight[100]}
      >
        <Typography
          fontWeight={theme.typography.fontWeightBold}
          fontSize="17px"
          color={theme.palette.text.primary}
        >
          인터페이스 소스
        </Typography>
      </Box>
      <Box
        padding="7px 16px"
        bgcolor={theme.palette.neutralLight[100]}
      >
        <Typography
          fontWeight={theme.typography.fontWeightBold}
          fontSize="17px"
          color={theme.palette.text.primary}
        >
          인터페이스 타겟
        </Typography>
      </Box>
      {(!!sourceCommonMessageFields.length || !!targetCommonMessagesFields.length) && (
        <>
          <MessageReviewModalTable
            title="공통메시지"
            tableName={`Source-common-message-table-${type}`}
            data={sourceCommonMessageFields}
          />

          <MessageReviewModalTable
            title="공통메시지"
            tableName={`Target-common-message-table-${type}`}
            data={targetCommonMessagesFields}
          />
        </>
      )}

      {(!!sourceTopMessagesFields.length || !!targetTopMessagesFields.length) && (
        <>
          <MessageReviewModalTable
            title="상위메시지"
            tableName={`Source-top-message-table-${type}`}
            data={sourceTopMessagesFields}
          />

          <MessageReviewModalTable
            title="상위메시지"
            tableName={`Target-top-message-table-${type}`}
            data={targetTopMessagesFields}
          />
        </>
      )}

      <MessageReviewModalTable
        title="메시지 상세"
        tableName={`Source-message-table-${type}`}
        data={sourceMessageDetail}
      />

      <MessageReviewModalTable
        title="메시지 상세"
        tableName={`Target-message-table-${type}`}
        data={targetMessageDetail}
      />
    </Box>
  );
};
export default MessageDetailTabView;
