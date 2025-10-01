import { useMemo } from 'react';

import { Box, Typography } from '@mui/material';

import { messageDetailColumns } from '@/components/organisms/message/constants';
import { TableViewMessageFieldDto } from '@/components/organisms/message/types';
import { formatProperties, formatRepeatType } from '@/components/organisms/message/utils';
import TableView from '@/components/organisms/table/tableView';

import { MessageFieldDto } from '@/apis/generated/data-contracts';

import { ITableViewColumnOption } from '@/types/tableView';

const MessageDetailView = ({
  rows,
  isShowTitle = true,
  tableName,
  isShowTableTitle = true,
}: {
  rows: MessageFieldDto[];
  isShowTitle?: boolean;
  tableName: string;
  isShowTableTitle?: boolean;
}) => {
  const data = useMemo(() => {
    if (rows && rows.length) {
      const temp: TableViewMessageFieldDto[] = [];

      rows.map((row) => {
        temp.push({
          sequence: row.sequence,
          level: row.level,
          physicalName: row.physicalName,
          logicalName: row.logicalName,
          fieldType: row.fieldType,
          length: row.length || '-',
          decimalSize: row.decimalSize || '-',
          defaultValue: row.defaultValue || '-',
          comments: row.comments || '-',
          repeatType: formatRepeatType(row.arraySize),
          arraySize: row.arraySize || '-',
          mask: row.mask ? row.mask : false,
          encryption: row.encryption ? row.encryption : false,
          metaCheck: '-', // pending to confirm
          include: row.include,
          properties: formatProperties(row.properties),
          resourceId: String(row?.resourceId || ''),
        } as unknown as TableViewMessageFieldDto);
      });

      return temp;
    }

    return [];
  }, [rows]);

  const columns = useMemo(() => {
    if (rows && rows.length) {
      const propertiesColumns: ITableViewColumnOption<MessageFieldDto>[] = [];

      rows[0]?.properties?.map((property) => {
        propertiesColumns.push({
          field: property.key,
          label: property.label,
          type: 'text',
          valueRenderAs: (rowData) => {
            const renderedValue = rowData.properties?.filter((item) => item.key === property.key) || [];

            return Object.keys(renderedValue[0]).length ? renderedValue[0].value : '-';
          },
        });
      });

      return [...messageDetailColumns, ...propertiesColumns];
    }

    return messageDetailColumns;
  }, [rows]);

  return (
    <>
      {isShowTitle && <Typography variant="contentTitle">메시지 상세 정보</Typography>}
      <Box marginTop={isShowTitle ? 5 : 0}>
        <TableView
          primaryKey="resourceId"
          rows={data}
          columnOptions={columns}
          tableName={tableName}
          levelFieldName="level"
          isShowTableTitle={isShowTableTitle}
          showOrderNumber
        />
      </Box>
    </>
  );
};

export default MessageDetailView;
