import { ReactNode } from 'react';

import { Stack, TableCell, Typography } from '@mui/material';

type TableEmptyProps = {
  numOfColumns?: number;
  children?: ReactNode;
};

const TableEmpty = ({ numOfColumns, children }: TableEmptyProps) => {
  return (
    <tr>
      <TableCell
        colSpan={numOfColumns}
        sx={{ borderBottom: 0 }}
      >
        <Stack
          direction="column"
          justifyContent="center"
          alignItems="center"
          sx={{ height: '160px' }}
        >
          {children ? (
            children
          ) : (
            <>
              <Typography fontSize="14px">생성된 리소스가 없습니다.</Typography>
              <Typography fontSize="14px">새로운 리소스를 생성해 보세요.</Typography>
            </>
          )}
        </Stack>
      </TableCell>
    </tr>
  );
};

export default TableEmpty;
