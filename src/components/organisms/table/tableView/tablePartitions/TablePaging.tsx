import { TablePagination } from '@mui/material';

import { ITableConfig } from '@/types/tableView';

type ITablePaging = {
  onPageChange: (page: number) => void;
  onRowsPerPageChange: (pageNumber: number) => void;
  paginationOptions: ITableConfig;
};

const TablePaging = ({
  onPageChange,
  onRowsPerPageChange,
  paginationOptions: { currentPage, totalCount, rowsPerPage, rowsPerPageOptions },
}: ITablePaging) => {
  const handlePageChange = (_event: React.MouseEvent | null, newPageIndex: number) => {
    onPageChange(newPageIndex);
  };

  const handleRowsPerPageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onRowsPerPageChange(Number(event.target.value));
  };
  return (
    <>
      <TablePagination
        component="div"
        rowsPerPageOptions={rowsPerPageOptions}
        rowsPerPage={rowsPerPage}
        count={totalCount}
        page={currentPage}
        onPageChange={handlePageChange}
        onRowsPerPageChange={handleRowsPerPageChange}
      />
    </>
  );
};

export default TablePaging;
