import { Controller, useFieldArray, UseFormReturn } from 'react-hook-form';

import { Add, ArrowDownward, ArrowUpward, Remove } from '@mui/icons-material';
import { Box, Button, Tooltip } from '@mui/material';

import TableForm from '@/components/organisms/table/tableForm';
import { useTableFormAction } from '@/components/organisms/table/tableForm/hook/useTableFormAction';
import { StyledOutlinedInput } from '@/components/organisms/table/tableForm/tablePartitions/styled';
import TableActionsPanel from '@/components/organisms/table/tableView/layout/TableActionsPanel';

import { commonCodePropertyInitValues } from '@/pages/foundation-data-manage/EIMS95107P/const';
import { CommonCodeModelProperty } from '@/pages/foundation-data-manage/EIMS95107P/model';
import { TCreateCommonCodeData } from '@/pages/foundation-data-manage/EIMS95107P/type';

import { IPlainObject } from '@/types/common';
import { TTableFormColumn } from '@/types/tableForm';
import { IActionConfig } from '@/types/tableReducer';

const TableFieldCommonCode = ({ tableUseForm }: { tableUseForm: UseFormReturn<TCreateCommonCodeData> }) => {
  const {
    control,
    formState: { errors },
  } = tableUseForm;

  const useFieldMethod = useFieldArray<{ formData: CommonCodeModelProperty[] }>({
    control,
    name: 'formData',
  });

  const createCommonCodeColumnOptions: TTableFormColumn<IPlainObject>[] = [
    {
      field: 'comments',
      label: '설명	',
      width: 288,
      valueRenderAs: (index: number) => (
        <Controller
          name={`formData.${index}.comments`}
          control={control}
          render={({ field: { onChange, value } }) => {
            return (
              <StyledOutlinedInput
                onChange={onChange}
                inputProps={{
                  maxLength: 100,
                }}
                value={value}
                placeholder={'Placeholder(100자 이내)'}
              />
            );
          }}
        />
      ),
    },
    {
      field: 'attribute',
      label: '속성',
      width: 288,
      valueRenderAs: (index: number) => (
        <Controller
          name={`formData.${index}.attribute`}
          control={control}
          render={({ field: { onChange, value } }) => {
            return (
              <StyledOutlinedInput
                onChange={onChange}
                inputProps={{
                  maxLength: 100,
                }}
                value={value}
                placeholder={'Placeholder(100자 이내)'}
              />
            );
          }}
        />
      ),
    },
  ];

  const {
    action: { handleCreate, handleDecreaseOrder, handleDelete, handleIncreaseOrder },
    useTableProps,
  } = useTableFormAction({
    fieldType: 'code',
    initValue: commonCodePropertyInitValues,
    useFieldMethod,
    tableUseForm,
  });
  const properties = tableUseForm.getValues('formData');

  const { selectedList } = useTableProps;

  const isDisableRemoveProperty = selectedList.some((key) => properties[key]?.base);

  const actionConfigCreateCommonCode = ({
    handleCreate,
    handleDelete,
    handleIncreaseOrder,
    handleDecreaseOrder,
  }: {
    handleCreate: () => void;
    handleDelete: () => void;
    handleIncreaseOrder: () => void;
    handleDecreaseOrder: () => void;
  }): IActionConfig => ({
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
            variant="contained"
            size="small"
            color="secondary"
            startIcon={<Remove />}
            onClick={handleDelete}
            disabled={!selectedList.length || isDisableRemoveProperty}
          >
            삭제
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
            onClick={handleDecreaseOrder}
            disabled={!selectedList.length}
          >
            아래로
          </Button>
        ),
      },
    ],
  });

  const actionConfig = actionConfigCreateCommonCode({
    handleCreate,
    handleDelete,
    handleIncreaseOrder,
    handleDecreaseOrder,
  });

  const columnOptions: TTableFormColumn<IPlainObject>[] = [
    {
      field: 'code',
      label: 'ID',
      width: 288,
      valueRenderAs: (index) => (
        <Controller
          key={`Control-code-${index}`}
          name={`formData.${index}.code`}
          control={control}
          rules={{ required: true }}
          render={({ field: { onChange, value } }) => {
            return (
              <Tooltip
                title={errors?.formData?.[index]?.code?.message as string}
                disableHoverListener={!errors?.formData?.[index]?.code?.message}
                disableFocusListener
                disableTouchListener
                placement="bottom-start"
              >
                <StyledOutlinedInput
                  id={`Input-${index}`}
                  type="text"
                  size="medium"
                  onChange={onChange}
                  value={value}
                  error={!!errors?.formData?.[index]?.code?.message}
                  autoComplete="off"
                  inputProps={{
                    maxLength: 50,
                  }}
                  placeholder="Placeholder(50자 이내)"
                  disabled={properties[index].base}
                />
              </Tooltip>
            );
          }}
        />
      ),
    },
    {
      field: 'name',
      label: '필드명',
      width: 288,
      valueRenderAs: (index) => (
        <Controller
          key={`Control-name-${index}`}
          name={`formData.${index}.name`}
          control={control}
          rules={{ required: true }}
          render={({ field: { onChange, value } }) => {
            return (
              <Tooltip
                title={errors?.formData?.[index]?.name?.message as string}
                disableHoverListener={!errors?.formData?.[index]?.name?.message}
                disableFocusListener
                disableTouchListener
                placement="bottom-start"
              >
                <StyledOutlinedInput
                  id={`Input-${index}`}
                  type="text"
                  size="medium"
                  onChange={onChange}
                  value={value}
                  inputProps={{
                    maxLength: 100,
                  }}
                  error={!!errors?.formData?.[index]?.name?.message}
                  autoComplete="off"
                  placeholder="Placeholder(100자 이내)"
                />
              </Tooltip>
            );
          }}
        />
      ),
    },
    ...createCommonCodeColumnOptions,
  ];

  return (
    <Box>
      <TableActionsPanel actionConfig={actionConfig} />
      <TableForm
        useTableProps={useTableProps}
        columnOptions={columnOptions}
        hasSelectRows
        tableName="createCommonCodeFormTable"
        showOrderNumber
      />
    </Box>
  );
};

export default TableFieldCommonCode;
