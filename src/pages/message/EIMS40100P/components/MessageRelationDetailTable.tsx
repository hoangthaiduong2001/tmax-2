import { Box } from '@mui/material';

import TableView from '@/components/organisms/table/tableView';
import useTableView from '@/components/organisms/table/tableView/hooks/useTable';

import {
  CommonMessageRelationDetailDto,
  MessageExtendedPropertyDto,
  MessageFieldDto,
  ParentMessageRelationDetailDto,
} from '@/apis/generated/data-contracts';
import { messageTableColumns } from '@/pages/integrated-inquiry/EIMS60101P/constants';
import { IMessageTable } from '@/pages/integrated-inquiry/EIMS60101P/types';

import { SortDirectionTypes } from '@/constants/table';
import { IPlainObject } from '@/types/common';
import { ITableViewColumnOption } from '@/types/tableView';

const MessageDetailTable = ({ data }: { data: CommonMessageRelationDetailDto | ParentMessageRelationDetailDto }) => {
  const { dispatch: messageDetailTableDispatch, tableConfig } = useTableView<IMessageTable>({
    sortDefault: {
      field: 'no',
      direction: SortDirectionTypes.ASC,
    },
  });

  const columnOptionsIncludeExtendedProperties = [
    ...messageTableColumns,
    ...((data.messageFields &&
      data?.messageFields[0]?.properties?.map((property) => {
        return {
          field: property.key,
          label: property.label,
          type: 'text',
          width: 120,
        } as ITableViewColumnOption<IPlainObject>;
      })) ||
      []),
  ];

  const refactorRows = (messageFields: MessageFieldDto[]) => {
    return (messageFields || []).map((row: MessageFieldDto) => {
      const temp = {};
      row.arraySize;
      row?.properties?.forEach((property: MessageExtendedPropertyDto) => {
        temp[property.key] = property.value;
      });

      const type = Number(row.arraySize);

      return {
        ...{
          ...row,
          repeatType: (row.arraySize === undefined && 'Not') || type === 0 ? 'Not' : type > 0 ? 'Fixed' : 'Avariable',
        },
        ...temp,
      };
    });
  };

  return (
    <Box>
      <TableView
        primaryKey="id"
        rows={data.messageFields ? refactorRows(data.messageFields) : []}
        dispatch={messageDetailTableDispatch}
        tableConfig={tableConfig}
        columnOptions={columnOptionsIncludeExtendedProperties}
        tableName={'message-detail-table'}
        levelFieldName="level"
        showOrderNumber
      />
    </Box>
  );
};

export default MessageDetailTable;
