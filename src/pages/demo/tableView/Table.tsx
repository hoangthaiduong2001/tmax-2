import { Box, Button, Paper } from '@mui/material';

import TableView from '@/components/organisms/table/tableView';
import useTableView from '@/components/organisms/table/tableView/hooks/useTable';
import TableActionsPanel from '@/components/organisms/table/tableView/layout/TableActionsPanel';

import { HistoryIcon, ImportIcon, PaintIcon, SearchIcon } from '@/assets/icons';
import { dataList } from '@/pages/demo/tableView/constant';
import { NodeDto } from '@/pages/demo/tableView/type';

import { SortDirectionTypes } from '@/constants/table';
import { IPlainObject } from '@/types/common';
import { IActionConfig } from '@/types/tableReducer';
import { ITableViewColumnOption } from '@/types/tableView';

const TableComponentExample = () => {
  // action panel config
  const actionConfig: IActionConfig = {
    advanceActions: [
      {
        useDivider: true,
        type: 'button',
        renderAs: () => (
          <Button
            variant="contained"
            size="small"
            color="secondary"
            startIcon={<PaintIcon />}
          >
            메타채우기
          </Button>
        ),
      },
      {
        type: 'button',
        renderAs: () => (
          <Button
            variant="contained"
            size="small"
            color="secondary"
            startIcon={<ImportIcon />}
          >
            액셀로등록하기
          </Button>
        ),
      },
      {
        type: 'button',
        renderAs: () => (
          <Button
            variant="contained"
            size="small"
            color="secondary"
            startIcon={<HistoryIcon />}
          >
            이전메세지조회
          </Button>
        ),
      },
      {
        type: 'button',
        renderAs: () => (
          <Button
            variant="contained"
            size="small"
            color="secondary"
            startIcon={<SearchIcon />}
          >
            메타검색
          </Button>
        ),
      },
    ],
  };

  //table form view config
  const columnViewOptions: ITableViewColumnOption<IPlainObject>[] = [
    {
      field: 'no',
      label: 'No',
      type: 'text',
      isSticky: true,
      width: 40,
    },
    {
      field: 'level',
      label: 'Lv',
      type: 'text',
      isSticky: true,
      width: 40,
    },
    {
      field: 'physicalName',
      isSticky: true,
      label: '물리명',
      type: 'text',
    },
    {
      field: 'logicalName',
      isSticky: true,
      label: '논리명',
      type: 'text',
    },
    {
      field: 'type',
      isSticky: true,
      label: '타입',
      type: 'text',
    },
    {
      field: 'length',
      label: '길이',
      type: 'text',
      isSticky: true,
      width: 70,
    },

    {
      field: 'decimal',
      label: '소수',
      type: 'text',
      isSticky: true,
      width: 70,
    },
    {
      field: 'default',
      label: '기본값',
      type: 'text',
      isSticky: true,
      width: 70,
    },
    {
      field: 'repeatType',
      label: '반복타입',
      type: 'text',
      width: 120,
    },
    {
      field: 'repeatTimes',
      label: '반복횟수',
      type: 'text',
      width: 120,
    },
    {
      field: 'metaCheck',
      label: '메타체크',
      type: 'text',
      width: 200,
    },
    {
      field: 'EncodeJSO',
      label: 'Encode(JSO Data)',
      type: 'text',
      width: 200,
    },
  ];

  const handleRowClick = (rowData: NodeDto) => {
    console.log('rowData', rowData);
  };

  const {
    dispatch: tableViewDispatch,
    tableConfig,
    selectedRows: tableViewSelectedRows,
  } = useTableView<NodeDto>({
    sortDefault: {
      field: 'physical_name',
      direction: SortDirectionTypes.ASC,
    },
  });

  return (
    <Box>
      <Paper sx={{ padding: 3 }}>
        <TableActionsPanel
          actionConfig={actionConfig}
          selectedRows={tableViewSelectedRows}
          dispatch={tableViewDispatch}
        />

        {/* to use pagination refer to src/pages/meta/EIMS80100P/index.tsx */}
        <TableView<NodeDto>
          primaryKey="no"
          rows={dataList}
          selectedRows={tableViewSelectedRows}
          dispatch={tableViewDispatch}
          columnOptions={columnViewOptions}
          tableConfig={tableConfig}
          onRowClick={handleRowClick}
          hasSelectRows
          tableName="test"
          maxHeight={300}
          useClickedToSelect
          totalCountTitle="전체"
        />
      </Paper>
    </Box>
  );
};

export default TableComponentExample;
