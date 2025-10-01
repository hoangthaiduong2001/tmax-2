import { Add } from '@mui/icons-material';
import { Button, Paper } from '@mui/material';

import PageContentWrapper from '@/components/molecules/pageContentWrapper';
import PageTitle from '@/components/molecules/pageTitle';
import Header from '@/components/organisms/header';
import TableView from '@/components/organisms/table/tableView';
import useTableView from '@/components/organisms/table/tableView/hooks/useTable';
import TableActionsPanel from '@/components/organisms/table/tableView/layout/TableActionsPanel';

import { HistoryIcon, ImportIcon, PaintIcon, SearchIcon } from '@/assets/icons';
import { dataList } from '@/pages/demo/tableView/constant';
import { NodeDto } from '@/pages/demo/tableView/type';

import { SortDirectionTypes } from '@/constants/table';
import { PageActionsWrapper, PageContainer } from '@/styled/components';
import { TBreadcrumb } from '@/types/breadcrumb';
import { IPlainObject } from '@/types/common';
import { IActionConfig } from '@/types/tableReducer';
import { ITableViewColumnOption } from '@/types/tableView';

const breadcrumbs: TBreadcrumb[] = [
  {
    title: 'Demo',
    path: '/demo',
  },
  {
    title: 'Table View',
    path: '/demo/table-view',
  },
];

//table form view config
const columnViewOptions: ITableViewColumnOption<IPlainObject>[] = [
  // {
  //   field: 'no',
  //   label: 'No',
  //   type: 'text',
  //   isSticky: true,
  //   width: 40,
  // },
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
  },
  {
    field: 'repeatTimes',
    label: '반복횟수',
    type: 'text',
  },
  {
    field: 'metaCheck',
    label: '메타체크',
    type: 'text',
  },
  {
    field: 'EncodeJSO',
    label: 'Encode(JSO Data)',
    type: 'text',
  },
];

const CommonComponentExamples = () => {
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

  const handleRowClick = (rowData: NodeDto) => {
    console.log('rowData', rowData);
  };

  const {
    dispatch: tableViewDispatch,

    selectedRows: tableViewSelectedRows,
    tableConfig,
  } = useTableView<NodeDto>({
    sortDefault: {
      field: 'physical_name',
      direction: SortDirectionTypes.ASC,
    },
  });

  return (
    <PageContainer>
      <Header>
        <PageTitle
          breadcrumbs={breadcrumbs}
          title="Table View Demo Page"
        />
        <PageActionsWrapper>
          <Button
            variant="outlined"
            startIcon={<Add />}
            size="large"
          >
            등록하기
          </Button>
        </PageActionsWrapper>
      </Header>
      <PageContentWrapper>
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
            tableName="testTree"
            useClickedToSelect
            totalCountTitle="전체"
            levelFieldName="level" // to get the field level when the table have the collapse
            rootLevel={0} // the root level of the collapse
            totalCountHelperMessage={'total data count'}
          />

          <TableView<NodeDto>
            primaryKey="no" // unique field to set key and select
            rows={dataList} // table data
            selectedRows={tableViewSelectedRows} // row data selected
            dispatch={tableViewDispatch} // is require to change state of useTableState to change the data of pagination, sort
            columnOptions={columnViewOptions} // columns config
            //  sort data
            // paginationOptions={{ ...tableFilter.paginationOptions, totalCount: dataList.length }} // pagination data
            onRowClick={handleRowClick} // click row  data handle
            hasSelectRows // has select row or not
            tableName="testTable" // this is the key of table if 2 table have the same key it will be wrong when running
            //maxHeight={200} // max height of table
            // useClickedToSelect // use this to select row data by clicked row and it only work when don't use select props
            totalCountTitle="전체" // set the text of the top of left table. It only show when you give a text
            // hiddenPaging // use to hidden pagination view
            // hiddenTooltip // use to hidden all tooltip
            // isLoading // use to set table loading status
            // isSingleSelect  // is use single select? if not it will be multiple
            // levelFieldName// this is the columns, which contains collapse data to generate tree. // if not have value => normal form table as below
            // onRowSelect              // this is the function to get selected list rows
            showOrderNumber // auto show order column
            tableConfig={tableConfig}
            // showPaging // use to show pagination view
          />
        </Paper>
      </PageContentWrapper>
    </PageContainer>
  );
};

export default CommonComponentExamples;
