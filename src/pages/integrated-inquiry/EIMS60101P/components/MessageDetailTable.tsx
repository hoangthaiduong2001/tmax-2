import { Box } from '@mui/material';

import CommonCollapse from '@/components/molecules/commonCollapse';
import MessageDetailView from '@/components/organisms/message/MessageDetailView';

import { GetMessageDetailDataDto } from '@/apis/generated/data-contracts';

import { StyledPageContentSection } from '@/styled/components';

const MessageDetailTable = ({ data }: { data: GetMessageDetailDataDto }) => {
  return (
    <StyledPageContentSection marginTop>
      {/* Common Message Table */}
      {(data?.commonMessages || []).map((commonMessage, idx) => {
        return (
          <CommonCollapse
            key={commonMessage.resourceId}
            title="공통메시지"
            subTile={commonMessage.messageId}
            defaultExpanded
          >
            <MessageDetailView
              rows={commonMessage.messageFields || []}
              isShowTitle={false}
              tableName={`common-message-detail-table-${idx}`}
            />
          </CommonCollapse>
        );
      })}

      {/* Top Message Table */}
      {(data?.parentMessages || []).map((parentMessage, idx) => {
        return (
          <CommonCollapse
            key={parentMessage.resourceId}
            title="상위메시지"
            subTile={parentMessage.messageId}
            defaultExpanded
          >
            <MessageDetailView
              rows={parentMessage.messageFields || []}
              isShowTitle={false}
              tableName={`top-message-detail-table-${idx}`}
            />
          </CommonCollapse>
        );
      })}

      {/* Message Detail Table */}
      <Box sx={{ marginTop: 5 }}>
        <MessageDetailView
          rows={data?.messageFields || []}
          tableName="message-detail-table"
        />
      </Box>
    </StyledPageContentSection>
  );
};

export default MessageDetailTable;
