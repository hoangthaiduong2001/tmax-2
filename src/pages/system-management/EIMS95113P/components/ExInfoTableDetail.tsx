import { Box, Typography } from '@mui/material';

import TableView from '@/components/organisms/table/tableView';
import useTableView from '@/components/organisms/table/tableView/hooks/useTable';

import { ExtensionPropertyFieldDto, MessageTypeFieldInputTypeEnum } from '@/apis/generated/data-contracts';
import { convertOptionResponseToInputValue } from '@/pages/foundation-data-manage/shared/ExtendedInformation/utils';
import { StyledComponentWrapper } from '@/pages/system-management/EIMS95113P/styled';

import { SortDirectionTypes } from '@/constants/table';
import { IPlainObject } from '@/types/common';
import { ITableViewColumnOption } from '@/types/tableView';

const ExInfoTableDetail = ({ tableData }: { tableData?: ExtensionPropertyFieldDto[] }) => {
  const newData = tableData?.map((rowData) => ({
    ...rowData,
    optionListLabel: rowData?.optionList?.[0]?.label,
    optionListValue: rowData?.optionList?.[0]?.value,
  }));

  const columnOptionExInfoDetai: ITableViewColumnOption<IPlainObject>[] = [
    {
      field: 'code',
      label: '확장정보 코드명',
      width: 250,
    },
    {
      field: 'name',
      label: '확장정보 표시명',
      width: 250,
    },
    {
      field: 'inputType',
      label: '입력 방식',
      width: 100,
    },
    {
      field: 'optionList',
      valueRenderAs(rowData) {
        return (
          <>
            <Typography
              sx={{
                overflow: 'hidden',
                textOverflow: 'revert-layer',
                whiteSpace: 'nowrap',
              }}
            >
              {rowData.inputTyep !== MessageTypeFieldInputTypeEnum.TEXT && !rowData.referencingCommonCode
                ? convertOptionResponseToInputValue(rowData.optionList)
                : '-'}
            </Typography>
          </>
        );
      },
    },
    {
      width: 100,
      field: 'mandatory',
      label: '필수여부',
      valueRenderAs(rowData) {
        return rowData.mandatory === true ? '필수' : '선택';
      },
    },
    {
      width: 100,
      field: 'defaultValue',
      valueRenderAs(rowData) {
        return (
          <>
            {rowData.defaultValue ? (
              <Typography
                sx={{
                  overflow: 'hidden',
                }}
              >
                {rowData.defaultValue}
              </Typography>
            ) : (
              <Typography sx={{ width: '100%' }}>-</Typography>
            )}
          </>
        );
      },
    },
    {
      field: 'comments',
      width: 100,
      valueRenderAs(rowData) {
        return (
          <>
            {rowData.comments ? (
              <Typography
                sx={{
                  overflow: 'hidden',
                  textOverflow: 'revert-layer',
                  whiteSpace: 'nowrap',
                }}
              >
                {rowData.comments}
              </Typography>
            ) : (
              <Typography sx={{ width: '100%' }}>-</Typography>
            )}
          </>
        );
      },
    },
  ];

  const {
    dispatch: tableViewDispatch,
    tableConfig,
    selectedRows: tableViewSelectedRows,
  } = useTableView<ExtensionPropertyFieldDto>({
    sortDefault: {
      field: '',
      direction: SortDirectionTypes.ASC,
    },
  });

  return (
    <StyledComponentWrapper>
      <Box>
        <Typography variant="contentTitle">확장 정보</Typography>
      </Box>
      <TableView
        primaryKey="resourceId"
        rows={newData || []}
        selectedRows={tableViewSelectedRows}
        dispatch={tableViewDispatch}
        columnOptions={columnOptionExInfoDetai}
        tableConfig={tableConfig}
        isSingleSelect
        tableName="ExInfoTableDetail"
        showOrderNumber
      />
    </StyledComponentWrapper>
  );
};

export default ExInfoTableDetail;
