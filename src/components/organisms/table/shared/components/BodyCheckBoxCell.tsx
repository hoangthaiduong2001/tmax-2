import { useCallback } from 'react';

import CheckBox from '@mui/material/Checkbox';

import { StyledTableCell } from '@/components/organisms/table/shared/styled';

import { IPlainObject } from '@/types/common';

type BodyCheckBoxCellProps<TRowDataType> = {
  checked: boolean;
  rowIndex?: number;
  row: TRowDataType;
  onChange?: ({ checked, rowIndex, row }: { rowIndex?: number; checked: boolean; row?: TRowDataType }) => void;
  isReadOnly?: boolean;
};

const BodyCheckBoxCell = <TRowDataType extends IPlainObject>({
  onChange,
  row,
  rowIndex,
  checked,
  isReadOnly,
  ...props
}: BodyCheckBoxCellProps<TRowDataType>) => {
  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onChange?.({
        rowIndex,
        checked: e.target.checked,
        row,
      });
    },
    [onChange, row, rowIndex]
  );

  return (
    <StyledTableCell
      key={'table-body-contents-selection'}
      align="center"
    >
      {!isReadOnly && (
        <CheckBox
          checked={checked}
          onChange={handleChange}
          onClick={(e) => e.stopPropagation()}
          {...props}
        />
      )}
      <div className="cellState" />
    </StyledTableCell>
  );
};

export default BodyCheckBoxCell;
