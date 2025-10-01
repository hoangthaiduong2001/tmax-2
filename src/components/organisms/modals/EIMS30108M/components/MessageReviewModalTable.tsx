import { Box, Typography } from '@mui/material';

import { columnMessageOptions } from '@/components/organisms/modals/EIMS30108M/constants';
import { TMessageTableProps } from '@/components/organisms/modals/EIMS30108M/type';
import TableView from '@/components/organisms/table/tableView';
import useTableView from '@/components/organisms/table/tableView/hooks/useTable';

import { MessageFieldDto } from '@/apis/generated/data-contracts';

import { SortDirectionTypes } from '@/constants/table';

const MessageReviewModalTable = ({
  columnOptions = columnMessageOptions,
  title,
  tableName,
  data = [],
  maxWidth = '568px',
}: TMessageTableProps<MessageFieldDto>) => {
  const { dispatch, tableConfig } = useTableView<MessageFieldDto>({
    sortDefault: {
      field: 'physical_name',
      direction: SortDirectionTypes.ASC,
    },
  });

  return (
    <Box maxWidth={maxWidth}>
      {title && (
        <Typography
          variant="contentTitle"
          color={({ palette }) => palette.text.primary}
          variantMapping={{ contentTitle: 'p' }}
          paddingBottom={6}
        >
          {title}
        </Typography>
      )}
      <TableView<MessageFieldDto>
        primaryKey="resourceId"
        rows={data}
        columnOptions={columnOptions}
        tableName={tableName}
        dispatch={dispatch}
        tableConfig={tableConfig}
        levelFieldName="level"
      />
    </Box>
  );
};

export default MessageReviewModalTable;
