import { useRef } from 'react';
import { Controller, useFieldArray, UseFormReturn } from 'react-hook-form';

import { KeyboardArrowDown } from '@mui/icons-material';
import { Autocomplete, TextField } from '@mui/material';
import { alpha } from '@mui/system';

import CommonCollapse from '@/components/molecules/commonCollapse';
import ExtendedPropertiesActionConfig from '@/components/organisms/extendedProperties/ExtendedPropertiesActionConfig';
import ConfirmModal from '@/components/organisms/modals/ConfirmModal';
import TableForm from '@/components/organisms/table/tableForm';
import { useTableFormAction } from '@/components/organisms/table/tableForm/hook/useTableFormAction';
import TableActionsPanel from '@/components/organisms/table/tableView/layout/TableActionsPanel';

import { PropertyTypeEnum } from '@/apis/generated/data-contracts';
import { initExtendedPropertiesData } from '@/pages/interface/EIMS50100P/constant';
import { InterfaceModel } from '@/pages/interface/EIMS50100P/type';
import { useGetOptionsByCommonCode } from '@/utils/hooks/useGetOptionsByCommonCode';

import { StyledPageContentSection } from '@/styled/components';
import theme from '@/theme';
import { ECommonCodeByCode, IDialogBaseRef, IPlainObject } from '@/types/common';
import { TTableFormColumn } from '@/types/tableForm';

type ExtendedProperties = 'ExtendedProperties' | 'sourceSystem.properties' | 'targetSystem.properties';

const ExtendedPropertiesSection = ({
  controlForm,
  fieldName,
  hasPadding = true,
  hasBoxShadow = true,
}: {
  controlForm: UseFormReturn<InterfaceModel>;
  fieldName: ExtendedProperties;
  hasPadding?: boolean;
  hasBoxShadow?: boolean;
}) => {
  const confirmDeleteModalRef = useRef<IDialogBaseRef>(null);

  const { control, setValue } = controlForm;

  const optionList = useGetOptionsByCommonCode({
    code: ECommonCodeByCode.INTERFACE_EXTENSION_PROPERTY,
  });

  const useFieldMethod = useFieldArray<InterfaceModel>({
    control: controlForm.control,
    name: fieldName,
  });

  const {
    action: { handleCreate, handleDelete, handleIncreaseOrder, handleDecreaseOrder },
    useTableProps,
  } = useTableFormAction({
    initValue: {
      ...initExtendedPropertiesData,
      type: fieldName === 'ExtendedProperties' ? PropertyTypeEnum.INTERFACE : PropertyTypeEnum.SYSTEM,
    },
    useFieldMethod,
    tableUseForm: controlForm,
    fieldArrayControlPath: fieldName,
  });

  const { selectedList } = useTableProps;

  const columnFormOptions: TTableFormColumn<IPlainObject>[] = [
    {
      field: 'key',
      label: 'Key',
      width: 240,
      valueRenderAs: (index) => (
        <Controller
          name={`${fieldName as ExtendedProperties}.${index}.label`}
          control={control}
          render={({ field: { value, onChange } }) => (
            <Autocomplete
              onChange={(e, value) => {
                if (typeof value === 'string') {
                  setValue(`${fieldName as ExtendedProperties}.${index}.key`, value);
                  onChange(value);
                  return;
                }

                setValue(`${fieldName as ExtendedProperties}.${index}.key`, value.value);
                onChange(value.label);
              }}
              freeSolo
              autoSelect
              value={value}
              options={optionList}
              forcePopupIcon
              disableClearable
              ListboxProps={{
                sx: {
                  '::-webkit-scrollbar': {
                    width: '6px',
                    height: '6px',
                  },
                  '::-webkit-scrollbar-thumb': {
                    borderRadius: '5px',
                    background: alpha(theme.palette.neutralLight[500], 0.4),
                  },
                  '::-webkit-scrollbar-track': {
                    background: theme.palette.neutralLight[50],
                  },
                  maxHeight: '210px',
                },
              }}
              popupIcon={
                <KeyboardArrowDown
                  sx={(theme) => ({
                    fontSize: 20,
                    color: theme.palette.text.primary,
                  })}
                />
              }
              renderInput={(params) => (
                <TextField
                  {...params}
                  InputProps={{
                    ...params.InputProps,
                    ...{
                      slotProps: { root: { style: { width: '210px', height: '28px', padding: 0 } } },
                      sx: {
                        '& .MuiAutocomplete-endAdornment': {
                          top: 2,
                        },
                      },
                    },
                  }}
                />
              )}
            />
          )}
        />
      ),
    },
    {
      field: 'value',
      label: 'Value',
      valueRenderAs: (index) => (
        <Controller
          name={`${fieldName as ExtendedProperties}.${index}.value`}
          control={control}
          rules={{ required: true }}
          render={({ field: { value, onChange } }) => (
            <TextField
              fullWidth
              size="small"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              placeholder="내용 입력"
            />
          )}
        />
      ),
    },
  ];

  return (
    <>
      <StyledPageContentSection
        marginTop
        hasPadding={hasPadding}
        hasBoxShadow={hasBoxShadow}
      >
        <CommonCollapse title="확장 속성">
          <>
            <TableActionsPanel
              actionConfig={ExtendedPropertiesActionConfig(
                selectedList,
                confirmDeleteModalRef,
                handleCreate,
                handleDelete,
                handleIncreaseOrder,
                handleDecreaseOrder
              )}
            />
            <TableForm
              columnOptions={columnFormOptions}
              hasSelectRows
              tableName={fieldName}
              showOrderNumber
              useTableProps={useTableProps}
            />
          </>
        </CommonCollapse>

        <ConfirmModal
          size="xs"
          title="확인하다"
          ref={confirmDeleteModalRef}
        >
          선택한 행을 삭제하시겠습니까?
        </ConfirmModal>
      </StyledPageContentSection>
    </>
  );
};

export default ExtendedPropertiesSection;
