import { useRef, useState } from 'react';
import { Controller, useFieldArray, UseFormReturn } from 'react-hook-form';

import { Add, ArrowDownward, ArrowUpward, Remove } from '@mui/icons-material';
import { Box, Button, MenuItem, Stack, Tooltip } from '@mui/material';

import SearchInputWithModal from '@/components/molecules/formControls/SearchInputWithModal';
import ConfirmModal from '@/components/organisms/modals/ConfirmModal';
import SearchCommonCode from '@/components/organisms/modals/EIMS30113M';
import TableForm from '@/components/organisms/table/tableForm';
import { useTableFormAction } from '@/components/organisms/table/tableForm/hook/useTableFormAction';
import { StyledOutlinedInput, StyledSelect } from '@/components/organisms/table/tableForm/tablePartitions/styled';
import TableActionsPanel from '@/components/organisms/table/tableView/layout/TableActionsPanel';

import {
  CommonCodeInfoDto,
  CreateMessageTypeFieldRequestInputTypeEnum,
  MessageTypeFieldDto,
} from '@/apis/generated/data-contracts';
import { commonCodeApi } from '@/apis/hooks/commonCode.hooks';
import { dropdownOption, inputMethodOptions } from '@/pages/foundation-data-manage/EIMS85104P/constants';
import { StyledGhostText, StyledTitle } from '@/pages/foundation-data-manage/EIMS85104P/styled';
import { TExInfoManageData } from '@/pages/foundation-data-manage/shared/ExtendedInformation/type';
import { convertOptionResponseToInputValue } from '@/pages/foundation-data-manage/shared/ExtendedInformation/utils';

import { StyledPageContentSection } from '@/styled/components';
import { IDialogBaseRef } from '@/types/common';
import { TTableFormColumn } from '@/types/tableForm';
import { IActionConfig } from '@/types/tableReducer';

const ExInfoTable = ({
  tableUseForm,
  typeOfTable,
  initialValueTable,
  titleTable,
}: {
  typeOfTable: string;
  tableUseForm: UseFormReturn<TExInfoManageData>;
  initialValueTable: MessageTypeFieldDto;
  titleTable: string;
}) => {
  const {
    control,
    formState: { errors },
    getValues,
    setValue,
    clearErrors,
  } = tableUseForm;

  const [clickedRowModal, setClickedRowModal] = useState<number | undefined>(undefined);
  const confirmDeleteModalRef = useRef<IDialogBaseRef>(null);

  const searchCommonCodeModalRef = useRef<IDialogBaseRef>(null);

  const [optionListCache, setOptionListCache] = useState<{ [code: string]: string }>({});

  const columnOptions: TTableFormColumn<MessageTypeFieldDto>[] = [
    {
      field: 'code',
      width: 220,
      label: '확장정보 코드명',
      valueRenderAs: (index) => (
        <Controller
          name={`formData.${index}.code`}
          control={control}
          render={({ field: { value } }) => (
            <SearchInputWithModal
              placeholder="공통코드 검색"
              value={value}
              required
              handleSearchIconClick={() => {
                setClickedRowModal(index);
                searchCommonCodeModalRef.current?.show();
              }}
              errorMessage={errors.formData?.[index]?.code?.message || ''}
              controlSx={{ padding: 0 }}
            />
          )}
        />
      ),
    },
    {
      field: 'name',
      label: '확장정보 표시명',
      type: 'text',
      width: 220,
      valueRenderAs: (index) => (
        <Controller
          name={`formData.${index}.name`}
          control={control}
          render={({ field: { value } }) => (
            <StyledGhostText
              fullWidth
              margin="none"
              value={value}
              readOnly
              placeholder="시스템 코드를 검색하면 코드가 입력됩니다."
            />
          )}
        />
      ),
    },
    {
      field: 'inputType',
      width: 180,
      label: '입력 방식',
      valueRenderAs: (index) => (
        <Controller
          name={`formData.${index}.inputType`}
          control={control}
          rules={{ required: true }}
          render={({ field: { onChange, value } }) => (
            <Tooltip
              title={errors.formData?.[index]?.inputType?.message as string}
              disableHoverListener={!errors.formData?.[index]?.inputType?.message}
              disableFocusListener
              disableTouchListener
              followCursor
              placement="bottom-start"
            >
              <StyledSelect
                onChange={(e) => {
                  onChange(e);
                  const hasReferencingCommonCode = !!getValues(`formData.${index}.referencingCommonCode`);
                  !hasReferencingCommonCode && setValue(`formData.${index}.optionList`, '');

                  if (hasReferencingCommonCode) {
                    handleGetOptionList(index);
                  }

                  clearErrors(`formData.${index}.optionList`);
                }}
                value={value || 'none'}
                size="small"
                error={!!errors.formData?.[index]?.inputType?.message}
              >
                <MenuItem
                  disabled
                  value={'none'}
                >
                  -
                </MenuItem>
                {inputMethodOptions.map((item, index) => {
                  return (
                    <MenuItem
                      key={index}
                      value={item.value}
                    >
                      {item.label}
                    </MenuItem>
                  );
                })}
              </StyledSelect>
            </Tooltip>
          )}
        />
      ),
    },
    {
      field: 'optionList',
      width: 250,
      label: '옵션',
      headerHelperMessage: '단건 입력: A, B;' + '\n' + '다건 입력: A, B; C, D;',
      valueRenderAs: (index) => (
        <Controller
          key={`Control-optionList-${index}`}
          name={`formData.${index}.optionList`}
          control={control}
          rules={{ required: true }}
          render={({ field: { onChange, value } }) => {
            return (
              <Tooltip
                title={errors?.formData?.[index]?.optionList?.message as string}
                disableHoverListener={!errors?.formData?.[index]?.optionList?.message}
                disableFocusListener
                disableTouchListener
                placement="bottom-start"
              >
                <StyledOutlinedInput
                  id={`Input-${index}`}
                  type="text"
                  size="medium"
                  onChange={onChange}
                  value={
                    Array.isArray(value) ? (value.length > 0 ? convertOptionResponseToInputValue(value) : '') : value
                  }
                  disabled={isDisabledOptions(index)}
                  error={!!errors?.formData?.[index]?.optionList?.message}
                  autoComplete="off"
                  placeholder={'-'}
                  inputProps={{
                    maxLength: 100,
                  }}
                />
              </Tooltip>
            );
          }}
        />
      ),
    },
    {
      field: 'mandatory',
      label: '필수여부',
      placeholderOption: { label: '-', value: 'none' },
      width: 250,
      valueRenderAs: (index) => (
        <Stack gap={5}>
          <Controller
            name={`formData.${index}.mandatory`}
            control={control}
            rules={{ required: true }}
            render={({ field: { onChange, value } }) => (
              <Tooltip
                title={errors.formData?.[index]?.mandatory?.message as string}
                disableHoverListener={!errors.formData?.[index]?.mandatory?.message}
                disableFocusListener
                disableTouchListener
                followCursor
                placement="bottom-start"
              >
                <StyledSelect
                  onChange={onChange}
                  required
                  value={value || 'none'}
                  size="small"
                  error={!!errors.formData?.[index]?.mandatory?.message}
                >
                  <MenuItem
                    disabled
                    value={'none'}
                  >
                    -
                  </MenuItem>
                  {dropdownOption.map((item, index) => {
                    return (
                      <MenuItem
                        key={index}
                        value={item.value}
                      >
                        {item.label}
                      </MenuItem>
                    );
                  })}
                </StyledSelect>
              </Tooltip>
            )}
          />

          <Controller
            key={`Control-defaultValue-${index}`}
            name={`formData.${index}.defaultValue`}
            control={control}
            rules={{ required: true }}
            render={({ field: { onChange, value } }) => {
              return (
                <>
                  <Tooltip
                    title={errors?.formData?.[index]?.defaultValue?.message as string}
                    disableHoverListener={!errors?.formData?.[index]?.defaultValue?.message}
                    disableFocusListener
                    disableTouchListener
                    placement="bottom-start"
                  >
                    <StyledOutlinedInput
                      id={`Input-${name}-${index}`}
                      type="text"
                      size="small"
                      required
                      onChange={onChange}
                      inputProps={{
                        maxLength: 100,
                      }}
                      value={value}
                      error={!!errors?.formData?.[index]?.defaultValue?.message}
                      autoComplete="off"
                      placeholder={'기본값 입력(100자 이내)'}
                    />
                  </Tooltip>
                </>
              );
            }}
          />
        </Stack>
      ),
    },
    {
      label: '설명',
      field: 'comment',
      width: 250,
      valueRenderAs: (index) => (
        <Controller
          key={`Control-comments-${index}`}
          name={`formData.${index}.comments`}
          control={control}
          rules={{ required: true }}
          render={({ field: { onChange, value } }) => {
            return (
              <Tooltip
                title={errors?.formData?.[index]?.comments?.message as string}
                disableHoverListener={!errors?.formData?.[index]?.comments?.message}
                disableFocusListener
                disableTouchListener
                placement="bottom-start"
              >
                <StyledOutlinedInput
                  id={`Input-${name}-${index}`}
                  type="text"
                  size="small"
                  onChange={onChange}
                  inputProps={{
                    maxLength: 100,
                  }}
                  value={value}
                  error={!!errors?.formData?.[index]?.comments?.message}
                  autoComplete="off"
                  placeholder={'표시 조건(100자 이내)'}
                />
              </Tooltip>
            );
          }}
        />
      ),
    },
  ];

  const actionConfigCreateExMessageManage = ({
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
            disabled={!selectedList.length}
            startIcon={<Remove />}
            onClick={() => confirmDeleteModalRef.current?.show(() => handleDelete())}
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
            disabled={!selectedList.length || rowData.length < 2}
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
            variant="contained"
            size="small"
            color="secondary"
            disabled={!selectedList.length || rowData.length < 2}
            startIcon={<ArrowDownward />}
            onClick={handleDecreaseOrder}
          >
            아래로
          </Button>
        ),
      },
    ],
  });

  const handleGetOptionList = async (index: number) => {
    const inputType = tableUseForm.watch(`formData.${index}.inputType`);
    const referencingCommonCode = tableUseForm.watch(`formData.${index}.referencingCommonCode`);
    const code = tableUseForm.watch(`formData.${index}.code`);

    if (
      inputType === CreateMessageTypeFieldRequestInputTypeEnum.READ_ONLY ||
      inputType === CreateMessageTypeFieldRequestInputTypeEnum.TEXT
    ) {
      setValue(`formData.${index}.optionList`, '');
      return;
    }

    if (referencingCommonCode) {
      // Check if the calculated value is available in optionListCache
      if (optionListCache[code]) {
        setValue(`formData.${index}.optionList`, optionListCache[code]);
        return;
      }

      // If not, call the API to get the new value
      const options = await getOptionListStringByCommonCode(code);

      // Update optionListCache
      setOptionListCache((prevCache) => ({
        ...prevCache,
        [code]: options || '', // Make sure the return value is a string
      }));

      setValue(`formData.${index}.optionList`, options);
      return;
    }
  };

  const getOptionListStringByCommonCode = async (value: string) => {
    const dataCommonCodeDetail = await commonCodeApi.getCommonCodeByCode(value);

    const formattedData = dataCommonCodeDetail.properties?.reduce((accumulator, item) => {
      if (item.name && item.code) {
        return accumulator + `${item.name},${item.code};`;
      }
      return accumulator;
    }, '');

    return formattedData;
  };

  const isDisabledOptions = (index: number): boolean => {
    return (
      getValues(`formData.${index}.inputType`) === CreateMessageTypeFieldRequestInputTypeEnum.READ_ONLY ||
      getValues(`formData.${index}.inputType`) === CreateMessageTypeFieldRequestInputTypeEnum.TEXT ||
      !!getValues(`formData.${index}.referencingCommonCode`)
    );
  };

  const handleSubmitSearchCommonCode = async (data: CommonCodeInfoDto) => {
    if (typeof clickedRowModal === 'undefined' || !Object.keys(data).length) {
      return;
    }

    setValue(`formData.${clickedRowModal}.code`, data.code, { shouldDirty: true });
    setValue(`formData.${clickedRowModal}.name`, data.name);
    setValue(`formData.${clickedRowModal}.referencingCommonCode`, !!data.resourceId);

    const cachedOptions = optionListCache[data.code];

    if (data.resourceId && cachedOptions !== undefined) {
      setValue(`formData.${clickedRowModal}.optionList`, cachedOptions);
    } else {
      if (
        data.resourceId &&
        getValues(`formData.${clickedRowModal}.inputType`) !== CreateMessageTypeFieldRequestInputTypeEnum.READ_ONLY &&
        getValues(`formData.${clickedRowModal}.inputType`) !== CreateMessageTypeFieldRequestInputTypeEnum.TEXT
      ) {
        const options = await getOptionListStringByCommonCode(data.code);
        setValue(`formData.${clickedRowModal}.optionList`, options);

        setOptionListCache((prevCache) => ({
          ...prevCache,
          [data.code]: options || '',
        }));
      } else {
        setValue(`formData.${clickedRowModal}.optionList`, '');
      }
    }

    clearErrors(`formData.${clickedRowModal}.code`);

    setClickedRowModal(undefined);
  };

  const useFieldMethod = useFieldArray<{ formData: any[] }>({
    control,
    name: 'formData',
  });

  const {
    action: { handleCreate, handleDecreaseOrder, handleDelete, handleIncreaseOrder },
    useTableProps,
  } = useTableFormAction({
    fieldType: 'code',
    initValue: initialValueTable,
    useFieldMethod,
    tableUseForm,
  });

  const { selectedList, rowData } = useTableProps;

  const actionConfig = actionConfigCreateExMessageManage({
    handleCreate,
    handleDelete,
    handleIncreaseOrder,
    handleDecreaseOrder,
  });

  return (
    <>
      <StyledPageContentSection marginTop>
        <StyledTitle variant="contentTitle">{titleTable}</StyledTitle>
        <Box marginTop={5}>
          <TableActionsPanel actionConfig={actionConfig} />
        </Box>
        <TableForm
          showOrderNumber
          columnOptions={columnOptions}
          hasSelectRows
          tableName={typeOfTable}
          maxHeight={300}
          useTableProps={useTableProps}
        />
      </StyledPageContentSection>

      <SearchCommonCode
        onSubmit={handleSubmitSearchCommonCode}
        modalRef={searchCommonCodeModalRef}
      />

      <ConfirmModal
        size="xs"
        title="확인하다"
        ref={confirmDeleteModalRef}
      >
        선택한 행을 삭제하시겠습니까?
      </ConfirmModal>
    </>
  );
};

export default ExInfoTable;
