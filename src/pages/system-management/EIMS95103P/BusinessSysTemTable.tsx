import { useFieldArray, UseFormReturn } from 'react-hook-form';

import { ArrowDownward, ArrowUpward } from '@mui/icons-material';
import { Button } from '@mui/material';

import TableForm from '@/components/organisms/table/tableForm';
import { useTableFormAction } from '@/components/organisms/table/tableForm/hook/useTableFormAction';
import TableActionsPanel from '@/components/organisms/table/tableView/layout/TableActionsPanel';

import {
  columnBusinessTableOptions,
  initBusinessFormValue,
  TCreateCommonHeaderBusinessData,
} from '@/pages/system-management/EIMS95103P/const';

import { IActionConfig } from '@/types/tableReducer';

const BusinessSystemTable = ({
  tableUseForm,
}: {
  tableUseForm: UseFormReturn<TCreateCommonHeaderBusinessData, any, undefined>;
}) => {
  const {
    control,
    formState: { errors },
  } = tableUseForm;

  const useFieldMethod = useFieldArray({
    control,
    name: 'formData',
  });

  const {
    action: { handleDecreaseOrder, handleIncreaseOrder },
    useTableProps,
  } = useTableFormAction({
    initValue: initBusinessFormValue,
    useFieldMethod,
    tableUseForm,
    isClearSelectOnChangeDataLength: true,
  });

  const { selectedList } = useTableProps;

  const actionConfig: IActionConfig = {
    primaryActions: [
      {
        type: 'button',
        renderAs: () => (
          <Button
            variant="contained"
            size="small"
            color="secondary"
            startIcon={<ArrowUpward />}
            onClick={handleIncreaseOrder}
            disabled={!selectedList.length}
          >
            위로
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
            startIcon={<ArrowDownward />}
            disabled={!selectedList.length}
            onClick={handleDecreaseOrder}
          >
            아래로
          </Button>
        ),
      },
    ],
  };

  return (
    <>
      <TableActionsPanel actionConfig={actionConfig} />
      <TableForm
        columnOptions={columnBusinessTableOptions}
        hasSelectRows
        tableName="businessFormTable"
        maxHeight={400}
        useTableProps={useTableProps}
        orderColumnTitle="Lv"
        showOrderNumber
      />
    </>
  );
};

export default BusinessSystemTable;
