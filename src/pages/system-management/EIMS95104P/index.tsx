import { useRef, useState } from 'react';
import { Controller, useFieldArray, useForm, UseFormReturn } from 'react-hook-form';

import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import { Add, ArrowDownward, ArrowUpward, Remove } from '@mui/icons-material';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import { Box, Button, MenuItem, Stack, Tooltip, Typography } from '@mui/material';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

import CmDropdown from '@/components/atoms/dropdown';
import LabelField from '@/components/atoms/label';
import TextFieldControlLabel from '@/components/molecules/formControls/TextFieldControlLabel';
import PageContentWrapper from '@/components/molecules/pageContentWrapper';
import PageTitle from '@/components/molecules/pageTitle';
import Header from '@/components/organisms/header';
import ConfirmModal from '@/components/organisms/modals/ConfirmModal';
import TableForm from '@/components/organisms/table/tableForm';
import { useTableFormAction } from '@/components/organisms/table/tableForm/hook/useTableFormAction';
import { StyledSelect } from '@/components/organisms/table/tableForm/tablePartitions/styled';
import TableActionsPanel from '@/components/organisms/table/tableView/layout/TableActionsPanel';

import {
  InterfaceIdFieldDto,
  InterfaceIdFieldStringIndexTypeEnum,
  InterfaceIdFieldTypeEnum,
  SaveInterfaceIdRuleRequestDto,
} from '@/apis/generated/data-contracts';
import { useGetInterfaceIdRule, useSaveInterfaceIdRule } from '@/apis/hooks/interfaceIdRule.hook';
import {
  stringIndexOption,
  systemManagementBreadcrumb,
  typeInterfaceIdOption,
} from '@/pages/system-management/EIMS95104P/const';
import { CreateInterfaceIdModel, InterfaceIdRuleSettingModel } from '@/pages/system-management/EIMS95104P/model';
import PreviewInterfaceCode from '@/pages/system-management/EIMS95104P/PreviewInterfaceCode';
import { StyledOutlinedInput } from '@/pages/system-management/EIMS95104P/styled';
import { TFormField, TInterfaceIdFieldData } from '@/pages/system-management/EIMS95104P/types';
import { Alert } from '@/utils/alert';
import { useGetOptionsByCommonCode } from '@/utils/hooks/useGetOptionsByCommonCode';

import { notificationMessages } from '@/constants/message';
import { FormContainer, FormControlContainer, StyledPageContentSection } from '@/styled/components';
import { FormControlLabelWrapper } from '@/styled/form';
import theme from '@/theme';
import { ECommonCodeByCode, IDialogBaseRef } from '@/types/common';
import { TTableFormColumn } from '@/types/tableForm';
import { IActionConfig } from '@/types/tableReducer';

class TableModel {
  @ValidateNested({ each: true })
  @Type(() => InterfaceIdRuleSettingModel)
  formData!: InterfaceIdRuleSettingModel[];
}

const resolverTable = classValidatorResolver(TableModel);
const resolverForm = classValidatorResolver(CreateInterfaceIdModel);

const InterfaceIdRuleSetup = () => {
  const [interfaceIdValue, setInterfaceIdValue] = useState<string>('');
  const [digitCount, setDigitCount] = useState<number>(0);

  const restDataTableRef = useRef<IDialogBaseRef>(null);

  const interfaceTypeOptions = useGetOptionsByCommonCode({
    code: ECommonCodeByCode.INTERFACE_TYPE,
    useDefaultError: true,
  });

  const {
    data: interfaceIdRuleData,
    fetchStatus,
    refetch: refetchDataTable,
  } = useGetInterfaceIdRule({
    interfaceType: interfaceIdValue,
    onError(error) {
      Alert(error.message || 'Something went wrong', 'Severe');
    },
  });

  const getDataCreateInterfaceId = (data: InterfaceIdFieldDto[]): InterfaceIdRuleSettingModel[] => {
    return data.map((item) => {
      const newItem: InterfaceIdRuleSettingModel = {};

      for (const [key, value] of Object.entries(item)) {
        newItem[key] = String(value || '');
      }

      return newItem;
    });
  };

  const dataTable = getDataCreateInterfaceId(interfaceIdRuleData?.fieldList || []);

  const elementCode = useGetOptionsByCommonCode({
    code: ECommonCodeByCode.INTERFACE_ID_RULE,
    useDefaultError: true,
  });

  const interfaceIdFormData = useForm<CreateInterfaceIdModel>({
    resolver: resolverForm,
    values: {
      interfaceType: interfaceIdRuleData?.interfaceType || '',
      delimiter: interfaceIdRuleData?.delimiter || '',
    },
  });

  const {
    control,
    formState: { isDirty: isDirtyBasicForm, errors: errorsForm },
    handleSubmit: handleSubmitCreateInterfaceId,
    watch: formDataWatch,
  } = interfaceIdFormData;

  const interfaceIdTableForm = useForm<TInterfaceIdFieldData>({
    resolver: resolverTable,
    values: { formData: dataTable || [] },
    mode: 'onChange',
  });

  const {
    control: controlTableForm,
    formState: { isDirty: isDirtyTable, errors: errorsTableForm },
    getValues,
    setValue,
    watch: watchTableForm,
    reset: resetTableForm,
    clearErrors: clearErrorsTableForm,
  } = interfaceIdTableForm;

  const useFieldMethod = useFieldArray({
    control: controlTableForm,
    name: 'formData',
  });

  const tableFieldsValue = watchTableForm('formData');

  const {
    action: { handleCreate, handleDelete, handleIncreaseOrder, handleDecreaseOrder },
    useTableProps,
  } = useTableFormAction({
    tableUseForm: interfaceIdTableForm,
    useFieldMethod: useFieldMethod,
    initValue: {
      type: '',
      code: '',
      digit: undefined,
      stringIndexType: '',
      emptyValue: '',
      level: (getValues('formData').length + 1).toString(),
    },
  });

  const { selectedList, rowData } = useTableProps;

  const resetValueAndClearErrors = (index: number) => {
    const isFixedValue = getValues(`formData.${index}.type`) === InterfaceIdFieldTypeEnum.FIXED_VALUE;

    (['code', 'digit', 'emptyValue', 'stringIndexType'] as TFormField[]).forEach((field) => {
      const fieldName = `formData.${index}.${field}` as const;
      setValue(fieldName, isFixedValue ? (field === 'digit' ? '0' : '') : '');
      clearErrorsTableForm(fieldName);
    });
  };

  const isDisabledInput = (index: number): boolean => {
    return getValues(`formData.${index}.type`) !== InterfaceIdFieldTypeEnum.FIXED_LENGTH;
  };

  const getFormDataAndCheckValidation = async (
    formRef: UseFormReturn<TInterfaceIdFieldData>
  ): Promise<{ formData: InterfaceIdRuleSettingModel[]; isValid: boolean }> => {
    const formData = formRef.getValues().formData as InterfaceIdRuleSettingModel[];

    const isValid = await formRef.trigger();
    return { formData, isValid };
  };

  const handleDigitWhenElemenBlur: (index: number) => React.FocusEventHandler<HTMLInputElement | HTMLTextAreaElement> =
    (index) => (event) => {
      const textInputValue = event.target.value;
      const count = textInputValue.length;
      setDigitCount(count);
      setValue(`formData.${index}.digit`, count.toString());
    };

  const handleFormatDataForSubmitTable = (data: InterfaceIdRuleSettingModel[]): InterfaceIdFieldDto[] => {
    const filteredData = data.map((item, index) => {
      const { type, code, digit, stringIndexType, emptyValue } = item;
      const result: InterfaceIdFieldDto = {
        sequence: index + 1,
        type: type as InterfaceIdFieldTypeEnum,
        code: code,
      };

      if (type === InterfaceIdFieldTypeEnum.FIXED_VALUE) {
        result.codeName = code;
        result.digit = Number(code?.length);
      }

      if (type === InterfaceIdFieldTypeEnum.FIXED_LENGTH) {
        result.stringIndexType = stringIndexType as InterfaceIdFieldStringIndexTypeEnum;
        result.emptyValue = emptyValue as string;
        result.digit = Number(digit);
      }

      return result;
    });

    return filteredData;
  };

  const { mutate: saveInterfaceIdRule, isLoading: isSaveInterfaceIdRule } = useSaveInterfaceIdRule();

  const handleSubmitForm = handleSubmitCreateInterfaceId(async (values) => {
    const { formData, isValid } = await getFormDataAndCheckValidation(interfaceIdTableForm);

    if (isValid) {
      const data: SaveInterfaceIdRuleRequestDto = {
        interfaceType: values.interfaceType,
        delimiter: values.delimiter,
        fieldList: handleFormatDataForSubmitTable(formData),
      };

      saveInterfaceIdRule(data, {
        onSuccess: () => {
          Alert(notificationMessages.createSuccess, 'Info');
          refetchDataTable();
        },
        onError: (err) => {
          Alert(err.message || 'Something went wrong', 'Severe');
        },
      });
    }
  });

  const actionConfig: IActionConfig = {
    primaryActions: [
      {
        type: 'button',
        renderAs: () => (
          <Button
            disabled={!interfaceIdRuleData?.interfaceType || rowData.length >= 9}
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
            disabled={!selectedList.length}
            onClick={handleDelete}
          >
            삭제
          </Button>
        ),
      },
      {
        type: 'button',
        renderAs: () => (
          <Button
            disabled={!selectedList.length || rowData.length < 2}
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
            disabled={!selectedList.length || rowData.length < 2}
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

  const columnInterfaceIdForView: TTableFormColumn<InterfaceIdRuleSettingModel>[] = [
    {
      field: 'type',
      label: '분류',
      width: 220,
      valueRenderAs: (index) => (
        <Controller
          key={`type-${index}`}
          name={`formData.${index}.type`}
          control={controlTableForm}
          rules={{ required: true }}
          render={({ field: { onChange, value } }) => (
            <Tooltip
              title={errorsTableForm.formData?.[index]?.['type']?.['message']}
              disableHoverListener={!errorsTableForm.formData?.[index]?.['type']}
              disableFocusListener
              disableTouchListener
              followCursor
              placement="bottom-start"
            >
              <StyledSelect
                onChange={(e) => {
                  onChange(e);
                  resetValueAndClearErrors(index);
                }}
                value={value || 'none'}
                size="small"
                required
                error={!!errorsTableForm.formData?.[index]?.['type']?.['message']}
                renderValue={
                  value
                    ? undefined
                    : () => (
                        <Typography
                          variant="body1"
                          color={({ palette }) => palette.text.placeholder}
                        >
                          분류 선택
                        </Typography>
                      )
                }
              >
                {typeInterfaceIdOption.map((item, index) => {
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
      field: 'code',
      label: '코드',
      width: 220,
      valueRenderAs: (index) => (
        <Controller
          key={`code-${index}`}
          name={`formData.${index}.code`}
          control={controlTableForm}
          rules={{ required: true }}
          render={({ field: { onChange, value } }) => (
            <>
              {!tableFieldsValue[index].type ? (
                <Box
                  display="flex"
                  alignItems="center"
                >
                  <ErrorOutlineIcon sx={{ fontSize: '16px', color: theme.palette.grey[400] }} />
                  <Typography
                    variant="body1"
                    color={theme.palette.grey[400]}
                  >
                    유형을 선택해주세요.
                  </Typography>
                </Box>
              ) : (
                <>
                  <Tooltip
                    title={errorsTableForm.formData?.[index]?.code?.message}
                    disableHoverListener={!errorsTableForm.formData?.[index]?.code}
                    disableFocusListener
                    disableTouchListener
                    followCursor
                    placement="bottom-start"
                  >
                    {tableFieldsValue[index].type !== InterfaceIdFieldTypeEnum.FIXED_VALUE ? (
                      <StyledSelect
                        onChange={onChange}
                        value={value || 'none'}
                        size="small"
                        required
                        error={!!errorsTableForm.formData?.[index]?.code?.message}
                        renderValue={
                          value
                            ? undefined
                            : () => (
                                <Typography
                                  variant="body1"
                                  color={({ palette }) => palette.text.placeholder}
                                >
                                  코드 선택
                                </Typography>
                              )
                        }
                      >
                        {elementCode.map((item, index) => (
                          <MenuItem
                            key={index}
                            value={item.value}
                          >
                            {item.label}
                          </MenuItem>
                        ))}
                      </StyledSelect>
                    ) : (
                      <StyledOutlinedInput
                        id={`elementInput-${index}`}
                        type="text"
                        size="medium"
                        inputProps={{ maxLength: 99 }}
                        onChange={onChange}
                        error={!!errorsTableForm.formData?.[index]?.code?.message}
                        onBlur={handleDigitWhenElemenBlur(index)}
                        value={value}
                        autoComplete="off"
                        placeholder={'직접'}
                      />
                    )}
                  </Tooltip>
                </>
              )}
            </>
          )}
        />
      ),
    },
    {
      field: 'digit',
      label: '자리수',
      width: 120,
      valueRenderAs: (index) => (
        <Controller
          key={`digit-${index}`}
          name={`formData.${index}.digit`}
          control={controlTableForm}
          rules={{ required: true }}
          render={({ field: { onChange, value } }) => (
            <>
              {tableFieldsValue[index].type && (
                <>
                  {tableFieldsValue[index].digit !== undefined &&
                  tableFieldsValue[index].type === InterfaceIdFieldTypeEnum.FIXED_VALUE ? (
                    <Typography>{tableFieldsValue[index].digit}</Typography>
                  ) : (
                    <>
                      {tableFieldsValue[index].type !== InterfaceIdFieldTypeEnum.FIXED_VALUE ? (
                        <Tooltip
                          title={errorsTableForm.formData?.[index]?.digit?.message}
                          disableHoverListener={!errorsTableForm.formData?.[index]?.digit}
                          disableFocusListener
                          disableTouchListener
                          followCursor
                          placement="bottom-start"
                        >
                          <StyledOutlinedInput
                            id={`digitInput-${index}`}
                            type="number"
                            size="medium"
                            onChange={onChange}
                            value={value}
                            error={!!errorsTableForm.formData?.[index]?.digit?.message}
                            disabled={isDisabledInput(index)}
                            autoComplete="off"
                            placeholder={'-'}
                          />
                        </Tooltip>
                      ) : (
                        <Typography>{digitCount}</Typography>
                      )}
                    </>
                  )}
                </>
              )}
            </>
          )}
        />
      ),
    },
    {
      field: 'stringIndexType',
      label: '문자열 인덱스',
      width: 220,
      valueRenderAs: (index) => (
        <Controller
          key={`stringIndexType-${index}`}
          name={`formData.${index}.stringIndexType`}
          control={controlTableForm}
          rules={{ required: true }}
          render={({ field: { onChange, value } }) => (
            <>
              {tableFieldsValue[index].type && (
                <>
                  {tableFieldsValue[index].type === InterfaceIdFieldTypeEnum.FIXED_LENGTH ? (
                    <Tooltip
                      title={errorsTableForm.formData?.[index]?.stringIndexType?.message}
                      disableHoverListener={!errorsTableForm.formData?.[index]?.stringIndexType}
                      disableFocusListener
                      disableTouchListener
                      followCursor
                      placement="bottom-start"
                    >
                      <StyledSelect
                        onChange={onChange}
                        value={value || 'none'}
                        size="small"
                        required
                        error={!!errorsTableForm.formData?.[index]?.stringIndexType?.message}
                      >
                        <MenuItem
                          disabled
                          value={'none'}
                        >
                          -
                        </MenuItem>
                        {stringIndexOption.map((item, index) => {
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
                  ) : (
                    <StyledOutlinedInput
                      id={`Input-${index}`}
                      type="text"
                      size="medium"
                      onChange={onChange}
                      value={value}
                      inputProps={{ maxLength: 1 }}
                      disabled
                      autoComplete="off"
                      placeholder={'-'}
                    />
                  )}
                </>
              )}
            </>
          )}
        />
      ),
    },
    {
      field: 'emptyValue',
      label: '빈 자리 값',
      width: 220,
      valueRenderAs: (index) => (
        <Controller
          key={`emptyValue-${index}`}
          name={`formData.${index}.emptyValue`}
          control={controlTableForm}
          rules={{ required: true }}
          render={({ field: { onChange, value } }) => (
            <>
              {tableFieldsValue[index].type && (
                <Tooltip
                  title={errorsTableForm.formData?.[index]?.emptyValue?.message}
                  disableHoverListener={!errorsTableForm.formData?.[index]?.emptyValue}
                  disableFocusListener
                  disableTouchListener
                  followCursor
                  placement="bottom-start"
                >
                  <StyledOutlinedInput
                    id={`Input-${index}`}
                    type="text"
                    size="medium"
                    onChange={onChange}
                    value={value}
                    error={!!errorsTableForm.formData?.[index]?.emptyValue?.message}
                    disabled={isDisabledInput(index)}
                    autoComplete="off"
                    inputProps={{ maxLength: 1 }}
                    placeholder={isDisabledInput(index) ? '-' : 'TEXT'}
                  />
                </Tooltip>
              )}
            </>
          )}
        />
      ),
    },
  ];

  return (
    <>
      <Header>
        <PageTitle
          breadcrumbs={systemManagementBreadcrumb}
          title="인터페이스 ID 설정"
          isShowBackIcon={false}
        />
      </Header>

      <PageContentWrapper>
        <StyledPageContentSection>
          <Typography variant="contentTitle">유형 선택</Typography>
          <FormContainer
            columns={1}
            marginTop={4}
          >
            <FormControlContainer columns={2}>
              <Controller
                name="interfaceType"
                control={control}
                render={({ field: { onChange, value } }) => (
                  <FormControlLabelWrapper>
                    <LabelField
                      label={'유형'}
                      required
                    />
                    <CmDropdown
                      data={interfaceTypeOptions}
                      value={value || ''}
                      placeholder="유형 선택"
                      onChange={(e) => {
                        onChange(e);
                        setInterfaceIdValue(e.target.value as string);
                      }}
                      sx={{ width: '330px', marginLeft: '8px' }}
                    />
                  </FormControlLabelWrapper>
                )}
              />
            </FormControlContainer>
          </FormContainer>
          <FormContainer
            columns={1}
            marginTop={4}
          >
            <FormControlContainer>
              <FormControlLabelWrapper>
                <LabelField label={'ID 미리보기'} />
                <Box
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  flex="1"
                  paddingY="20px"
                >
                  <PreviewInterfaceCode
                    value={tableFieldsValue}
                    delimiter={formDataWatch('delimiter')}
                  />
                </Box>
              </FormControlLabelWrapper>
            </FormControlContainer>
          </FormContainer>
        </StyledPageContentSection>

        <StyledPageContentSection marginTop>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant="contentTitle">
              {!interfaceIdRuleData?.interfaceType ? 'ID 생성 규칙' : 'ID 생성 규칙 정보'}
            </Typography>
            <Stack gap={4}>
              <Button
                color="secondary"
                variant="text"
                disabled={(!isDirtyTable && !isDirtyBasicForm) || isSaveInterfaceIdRule}
                onClick={() =>
                  restDataTableRef.current?.show(() => {
                    resetTableForm();
                    refetchDataTable();
                  })
                }
              >
                초기화
              </Button>
              <Button
                color="primary"
                disabled={(!isDirtyTable && !isDirtyBasicForm) || isSaveInterfaceIdRule || !interfaceIdRuleData}
                onClick={handleSubmitForm}
              >
                저장하기
              </Button>
            </Stack>
          </Box>
          <FormContainer
            columns={1}
            marginTop={4}
          >
            <FormControlContainer columns={2}>
              <Controller
                name="delimiter"
                control={control}
                render={({ field: { onChange, value } }) => (
                  <TextFieldControlLabel
                    onChange={onChange}
                    disabled={!interfaceIdRuleData?.delimiter}
                    value={value || ''}
                    placeholder="구분자 입력 ( - _ / 가능)"
                    required
                    maxLength={1}
                    errorMessage={errorsForm.delimiter?.message}
                    label={'필드 구분자'}
                    controlSx={{ maxWidth: '390px' }}
                  />
                )}
              />
            </FormControlContainer>
          </FormContainer>
          <Box paddingTop="16px">
            <TableActionsPanel actionConfig={actionConfig} />
            <TableForm
              columnOptions={columnInterfaceIdForView}
              hasSelectRows
              tableName="createInterfaceIdTable"
              maxHeight={500}
              isLoading={fetchStatus === 'fetching'}
              useTableProps={useTableProps}
              showOrderNumber
              orderColumnTitle="순서"
            />
          </Box>
        </StyledPageContentSection>
      </PageContentWrapper>
      <ConfirmModal
        size="xs"
        ref={restDataTableRef}
        title="초기화 하시겠습니까?"
      >
        <Box
          display="flex"
          flexDirection="column"
        >
          <Typography>최종적으로 저장된 상태값으로 초기화 합니다.</Typography>
        </Box>
      </ConfirmModal>
    </>
  );
};

export default InterfaceIdRuleSetup;
