import { ChangeEvent, memo } from 'react';

import CheckBox from '@mui/material/Checkbox';

import { StyledCheckBoxWrapper, StyledTableCellCheckBox } from '@/components/organisms/table/shared/styled';

interface IHeaderCheckBoxCellProps {
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  rowsCount: number;
  selectedRowsCount: number;
  disabled?: boolean;
}

const HeaderCheckBoxCell = memo(({ rowsCount, selectedRowsCount, onChange, ...props }: IHeaderCheckBoxCellProps) => {
  return (
    <StyledTableCellCheckBox>
      <StyledCheckBoxWrapper>
        <CheckBox
          checked={!!rowsCount && rowsCount === selectedRowsCount}
          onChange={onChange}
          indeterminate={!!selectedRowsCount && rowsCount !== selectedRowsCount}
          {...props}
        />
      </StyledCheckBoxWrapper>
    </StyledTableCellCheckBox>
  );
}) as (props: IHeaderCheckBoxCellProps) => JSX.Element;

export default HeaderCheckBoxCell;
