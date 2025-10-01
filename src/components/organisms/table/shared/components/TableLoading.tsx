import { Box, CircularProgress, Stack, styled, TableCell } from '@mui/material';

const StyledTableLoading = styled(Box)({
  height: '98%',
  width: '100%',
  position: 'absolute',
  zIndex: 10,
});

const StyledStack = styled(Stack)(({ theme }) => ({
  height: '100%',
  width: '100%',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: theme.palette.neutralLight[25],
}));

type TableLoadingProps = {
  isLoading?: boolean;
};

const TableLoading = ({ isLoading }: TableLoadingProps) => {
  return (
    <tr>
      <TableCell sx={{ border: 0 }}>
        <StyledTableLoading sx={{ display: isLoading ? 'block' : 'none' }}>
          <StyledStack>
            <CircularProgress size={30} />
          </StyledStack>
        </StyledTableLoading>
      </TableCell>
    </tr>
  );
};

export default TableLoading;
