import { Box } from '@mui/material';

import TableFormUI from '@/components/organisms/table/tableForm/tablePartitions/TableFormUI';

import { IPlainObject } from '@/types/common';
import { ITableForm } from '@/types/tableForm';

const TableForm = <TRowDataType extends IPlainObject, TModel extends IPlainObject>({
  columnOptions,
  isSingleSelect,
  isLoading,
  hasSelectRows,
  tableName,
  maxHeight,
  useTableProps,
  showOrderNumber,
  fieldArrayControlName,
  orderColumnTitle,
  handleOpenIncludeCollapse,
}: ITableForm<TRowDataType, TModel>) => {
  const {
    control,
    formErrors,
    handleCheckAll,
    handleCheckRow,
    rowData,
    selectedList = [],
    levelFieldName,
    rootLevel,
    getValues,
    setValue,
  } = useTableProps || {};

  return (
    <Box marginTop="1rem">
      <TableFormUI<TRowDataType, TModel>
        columnOptions={columnOptions}
        hasSelectRows={hasSelectRows}
        isSingleSelect={isSingleSelect}
        isLoading={isLoading}
        tableName={tableName}
        maxHeight={maxHeight}
        showOrderNumber={showOrderNumber}
        onClickCheckAll={handleCheckAll}
        onClickCheckRow={handleCheckRow}
        selectedRows={selectedList}
        levelFieldName={levelFieldName}
        rootLevel={rootLevel}
        formErrors={formErrors}
        control={control}
        rows={rowData}
        fieldArrayControlName={fieldArrayControlName}
        orderColumnTitle={orderColumnTitle}
        handleOpenIncludeCollapse={handleOpenIncludeCollapse}
        getValues={getValues}
        setValue={setValue}
      />
    </Box>
  );
};

export default TableForm;
