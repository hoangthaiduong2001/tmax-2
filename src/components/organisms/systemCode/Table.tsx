import { useEffect } from 'react';

import TableView from '@/components/organisms/table/tableView';
import useTableView from '@/components/organisms/table/tableView/hooks/useTable';
import { TableViewActions } from '@/components/organisms/table/tableView/state/action';

import { BusinessSystemCodeDto, GetBusinessSystemCodeDataDto } from '@/apis/generated/data-contracts';

import { systemCodeColumnOptions } from '@/constants/systemCode';
import { SortDirectionTypes } from '@/constants/table';

const SystemCodeTable = ({
  data,
  handleRowClick,
  tableName,
  isLoading = false,
}: {
  data: BusinessSystemCodeDto[];
  handleRowClick: (data: GetBusinessSystemCodeDataDto) => void;
  tableName: string;
  isLoading?: boolean;
}) => {
  const {
    dispatch: tableViewDispatch,
    tableConfig,
    selectedRows,
  } = useTableView<BusinessSystemCodeDto>({
    sortDefault: {
      field: 'code',
      direction: SortDirectionTypes.ASC,
    },
  });

  useEffect(() => {
    if (!isLoading) TableViewActions.changeSelectedRows(tableViewDispatch)([]);
  }, [isLoading]);

  return (
    <TableView<GetBusinessSystemCodeDataDto>
      primaryKey="code"
      rows={isLoading ? [] : data}
      dispatch={tableViewDispatch}
      tableConfig={{
        ...tableConfig,
        totalCount: data.length ? data.length : 0,
      }}
      columnOptions={systemCodeColumnOptions}
      onRowClick={handleRowClick}
      tableName={tableName}
      minHeight={210}
      maxHeight={210}
      useClickedToSelect
      totalCountTitle={tableName}
      selectedRows={selectedRows}
      isShowTableTitle
      tableEmptyText="조회결과가 없습니다."
      isLoading={isLoading}
      showOrderNumber
    />
  );
};

export default SystemCodeTable;
