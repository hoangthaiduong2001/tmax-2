import { Box } from '@mui/material';

import { messageListTableColumnsConfig } from '@/components/organisms/modals/shareComponents/const';
import TableView from '@/components/organisms/table/tableView';
import { IUseTableResult } from '@/components/organisms/table/tableView/hooks/useTable';

import { MessageInfoDto } from '@/apis/generated/data-contracts';

import { IPlainObject } from '@/types/common';
import { ITableConfig } from '@/types/tableView';

const TableListModal = ({
  isLoading,
  onRowClick,
  messageList = [],
  tableInfo,
  totalCount = 0,
}: {
  onRowClick: (row: MessageInfoDto) => void;
  messageList?: MessageInfoDto[];
  tableInfo?: IUseTableResult<MessageInfoDto, IPlainObject>;
  totalCount: number;
  isLoading: boolean;
}) => {
  const { dispatch: tableViewDispatch, selectedRows: tableViewSelectedRows, tableConfig } = tableInfo || {};

  const handleClickRow = (row: MessageInfoDto) => {
    onRowClick(row);
  };

  return (
    <>
      <Box marginTop="1px">
        <TableView<MessageInfoDto>
          primaryKey="resourceId"
          rows={messageList}
          selectedRows={tableViewSelectedRows}
          dispatch={tableViewDispatch}
          columnOptions={messageListTableColumnsConfig}
          useClickedToSelect
          totalCountTitle={'검색결과'}
          onRowClick={handleClickRow}
          showOrderNumber
          isLoading={isLoading}
          totalCountHelperMessage={'설정값과 동일한 업무시스템, 메시지타입을 기준으로 기본 조회합니다'}
          tableName="tableListModal"
          tableConfig={{ ...tableConfig, totalCount: totalCount } as ITableConfig}
          showPaging
        />
      </Box>
    </>
  );
};

export default TableListModal;
