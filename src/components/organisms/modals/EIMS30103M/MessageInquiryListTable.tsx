import { Box } from '@mui/material';

import { messageInquiryListColumnsConfig } from '@/components/organisms/modals/EIMS30103M/const';
import TableView from '@/components/organisms/table/tableView';
import { IUseTableResult } from '@/components/organisms/table/tableView/hooks/useTable';

import { MessageInfoDto } from '@/apis/generated/data-contracts';

import { IPlainObject } from '@/types/common';

const MessageInquiryListTable = ({
  onRowClick,
  messageList,
  tableInfo,
  isLoading,
  totalCount = 0,
}: {
  onRowClick: (row: MessageInfoDto) => void;
  messageList: MessageInfoDto[] | undefined;
  tableInfo: IUseTableResult<MessageInfoDto, IPlainObject>;
  totalCount: number;
  isLoading?: boolean;
}) => {
  const { dispatch: tableViewDispatch, selectedRows: tableViewSelectedRows, tableConfig } = tableInfo;

  const handleClickRow = (row: MessageInfoDto) => {
    onRowClick(row);
  };

  return (
    <>
      <Box marginTop="1px">
        <TableView<MessageInfoDto>
          primaryKey="resourceId"
          rows={messageList || []}
          selectedRows={tableViewSelectedRows}
          dispatch={tableViewDispatch}
          columnOptions={messageInquiryListColumnsConfig}
          useClickedToSelect
          totalCountTitle={'검색결과'}
          showOrderNumber
          isLoading={isLoading}
          onRowClick={handleClickRow}
          totalCountHelperMessage={'설정값과 동일한 업무시스템, 메시지타입을 기준으로 기본 조회합니다'}
          tableName="messageInquiryListTable"
          tableConfig={{ ...tableConfig, totalCount: totalCount }}
          showPaging
        />
      </Box>
    </>
  );
};

export default MessageInquiryListTable;
