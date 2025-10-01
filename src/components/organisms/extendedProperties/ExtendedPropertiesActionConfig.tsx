import { RefObject } from 'react';

import { Add, ArrowDownward, ArrowUpward, Remove } from '@mui/icons-material';
import { Button } from '@mui/material';

import { IDialogBaseRef } from '@/types/common';
import { IActionConfig } from '@/types/tableReducer';

const ExtendedPropertiesActionConfig = (
  selectedList: number[],
  modalRef: RefObject<IDialogBaseRef>,
  handleCreate: () => void,
  handleDelete: () => void,
  handleIncreaseOrder: () => void,
  handleDecreaseOrder: () => void
): IActionConfig => {
  return {
    primaryActions: [
      {
        type: 'button',
        renderAs: () => (
          <Button
            variant="contained"
            size="small"
            color="secondary"
            startIcon={<Add />}
            onClick={handleCreate}
          >
            추가
          </Button>
        ),
      },
      {
        type: 'button',
        useDivider: true,
        renderAs: () => (
          <Button
            disabled={selectedList.length === 0}
            variant="contained"
            size="small"
            color="secondary"
            startIcon={<Remove />}
            onClick={() => modalRef.current?.show(handleDelete)}
          >
            삭제
          </Button>
        ),
      },
      {
        type: 'button',
        renderAs: () => (
          <Button
            disabled={selectedList.length === 0}
            variant="contained"
            size="small"
            color="secondary"
            startIcon={<ArrowUpward />}
            onClick={handleIncreaseOrder}
          >
            위로
          </Button>
        ),
      },
      {
        type: 'button',
        renderAs: () => (
          <Button
            disabled={selectedList.length === 0}
            variant="contained"
            size="small"
            color="secondary"
            startIcon={<ArrowDownward />}
            onClick={handleDecreaseOrder}
          >
            아래로
          </Button>
        ),
      },
    ],
  };
};

export default ExtendedPropertiesActionConfig;
