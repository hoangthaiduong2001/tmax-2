import TableView from '@/components/organisms/table/tableView';
import useTableView from '@/components/organisms/table/tableView/hooks/useTable';

import { CommonCodePropertyDto } from '@/apis/generated/data-contracts';
import { commonCodeDetailColumnOptions } from '@/pages/foundation-data-manage/EIMS95112P/const';

import { SortDirectionTypes } from '@/constants/table';

const TableCommonCodeDetail = ({ tableData }: { tableData: CommonCodePropertyDto[] }) => {
  const {
    dispatch: tableViewDispatch,
    tableConfig,
    selectedRows: tableViewSelectedRows,
  } = useTableView<CommonCodePropertyDto>({
    sortDefault: {
      field: '',
      direction: SortDirectionTypes.ASC,
    },
  });

  return (
    <>
      <TableView<CommonCodePropertyDto>
        primaryKey="code"
        rows={tableData}
        selectedRows={tableViewSelectedRows}
        dispatch={tableViewDispatch}
        columnOptions={commonCodeDetailColumnOptions}
        tableConfig={tableConfig}
        isSingleSelect
        tableName="commonCodeFormTableDetail"
        showOrderNumber
      />
    </>
  );
};

export default TableCommonCodeDetail;
