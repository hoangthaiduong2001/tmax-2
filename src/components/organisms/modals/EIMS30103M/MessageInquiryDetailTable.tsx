import { Box, Typography } from '@mui/material';

import { messageInquiryDetailColumnsConfig } from '@/components/organisms/modals/EIMS30103M/const';
import TableView from '@/components/organisms/table/tableView';
import useTableView from '@/components/organisms/table/tableView/hooks/useTable';

import { MessageDetailDto } from '@/apis/generated/data-contracts';

import { SortDirectionTypes } from '@/constants/table';

const MessageInquiryDetailTable = ({
  dataDetailTable,
  isLoading,
}: {
  dataDetailTable?: MessageDetailDto | undefined;
  isLoading?: boolean;
}) => {
  const {
    dispatch: tableViewDispatch,
    selectedRows: tableViewSelectedRows,
    tableConfig,
    queryParams: tableFilter,
  } = useTableView({
    sortDefault: {
      field: 'physicalName',
      direction: SortDirectionTypes.DESC,
    },
    filterDefault: {},
  });

  return (
    <Box
      sx={{
        border: ({ palette }) => `1px solid ${palette.border['01']}`,
        height: '100%',
      }}
      paddingY={5}
      paddingX={6}
      overflow={'auto'}
    >
      <Typography variant="contentTitle">선택된 메시지 상세</Typography>
      <TableView
        primaryKey="physicalName"
        maxHeight={575}
        rows={dataDetailTable?.messageFields || []}
        selectedRows={tableViewSelectedRows}
        dispatch={tableViewDispatch}
        columnOptions={messageInquiryDetailColumnsConfig}
        tableName="messageInquiryDetailTable"
        showOrderNumber
        isLoading={isLoading}
        levelFieldName="level"
        tableConfig={tableConfig}
      />
    </Box>
  );
};

export default MessageInquiryDetailTable;
