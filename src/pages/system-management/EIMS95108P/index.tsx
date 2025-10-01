import { Controller, useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import { Check } from '@mui/icons-material';
import { Box, Button, Typography } from '@mui/material';

import RadioGroupControlLabel from '@/components/molecules/formControls/RadioGroupControlLabel';
import SelectControlLabel from '@/components/molecules/formControls/SelectControlLabel';
import TextFieldControlLabel from '@/components/molecules/formControls/TextFieldControlLabel';
import PageTitle from '@/components/molecules/pageTitle';
import Header from '@/components/organisms/header';

import {
  CreateExtensionPropertyFieldRequestDto,
  CreateExtensionPropertyRequestDto,
  CreateMessageTypeFieldRequestTypeEnum,
} from '@/apis/generated/data-contracts';
import { useCreateExtensionProperty } from '@/apis/hooks/extensionProperty.hooks';
import ExInfoTable from '@/pages/foundation-data-manage/shared/ExtendedInformation/ExInfoTable';
import { ExInfoManageTableModel } from '@/pages/foundation-data-manage/shared/ExtendedInformation/model';
import { TExInfoManageData } from '@/pages/foundation-data-manage/shared/ExtendedInformation/type';
import {
  getFormDataAndCheckValidation,
  handleFormatTableData,
} from '@/pages/foundation-data-manage/shared/ExtendedInformation/utils';
import {
  exInfoManageBreadcrumb,
  initialValues,
  initialValueTable,
  resourceTypeOptions,
} from '@/pages/system-management/EIMS95108P/const';
import { ExtensionPropertyModel } from '@/pages/system-management/EIMS95108P/types';
import { paths } from '@/routes/paths';
import { Alert } from '@/utils/alert';
import { useGetOptionsByCommonCode } from '@/utils/hooks/useGetOptionsByCommonCode';

import { notificationMessages } from '@/constants/message';
import {
  FormContainer,
  FormControlContainer,
  PageActionsWrapper,
  PageContentWrapper,
  StyledPageContentSection,
} from '@/styled/components';
import { ECommonCodeByCode } from '@/types/common';

const resolverForm = classValidatorResolver(ExtensionPropertyModel);

const resolverTable = classValidatorResolver(ExInfoManageTableModel);

const ExInfoCreate = () => {
  const navigate = useNavigate();

  const interfaceTypeOptions = useGetOptionsByCommonCode({
    code: ECommonCodeByCode.INTERFACE_TYPE,
    hasAllOption: true,
  });

  const handlingTypeOptions = useGetOptionsByCommonCode({
    code: ECommonCodeByCode.INTERFACE_HANDLING_TYPE,
    hasAllOption: true,
  });

  const responseTypeOptions = useGetOptionsByCommonCode({
    code: ECommonCodeByCode.INTERFACE_RESPONSE_TYPE,
    hasAllOption: true,
  });

  const { mutate: createExtensionProperty } = useCreateExtensionProperty();

  const {
    control,
    handleSubmit: handleSubmitForm,
    formState: { errors, isDirty: isDirtyForm },
  } = useForm<CreateExtensionPropertyRequestDto>({
    resolver: resolverForm,
    values: initialValues,
  });

  const ExInfoFormRef = useForm<TExInfoManageData>({
    resolver: resolverTable,
    values: { formData: [] },
    mode: 'onChange',
  });

  const handleCreateExInfo = handleSubmitForm(async (values) => {
    const [dataBasicForm, exInfoResult] = await Promise.all([
      {
        ...values,
        priority: Number(values.priority),
      },
      getFormDataAndCheckValidation(ExInfoFormRef),
    ]);

    if (exInfoResult.isValid) {
      const { formData: exInfoData } = exInfoResult;

      const combinedData = [...handleFormatTableData<CreateExtensionPropertyFieldRequestDto>(exInfoData)];

      const data: CreateExtensionPropertyRequestDto = {
        ...dataBasicForm,
        interfaceType: dataBasicForm.interfaceType === 'all' ? '*' : dataBasicForm.interfaceType,
        handlingType: dataBasicForm.handlingType === 'all' ? '*' : dataBasicForm.handlingType,
        responseType: dataBasicForm.responseType === 'all' ? '*' : dataBasicForm.responseType,
        fields: combinedData,
      };

      createExtensionProperty(data, {
        onSuccess() {
          Alert(notificationMessages.createSuccess, 'Info');
          navigate(paths.system.extendedInformation.index);
        },
        onError(res) {
          Alert(res.message || 'Something went wrong', 'Severe');
        },
      });
    }
  });

  return (
    <>
      <Header>
        <PageTitle
          breadcrumbs={exInfoManageBreadcrumb}
          title="확장정보 등록"
        />
        <PageActionsWrapper>
          <Button
            startIcon={<Check />}
            size="large"
            onClick={handleCreateExInfo}
            disabled={!isDirtyForm}
          >
            등록하기
          </Button>
        </PageActionsWrapper>
      </Header>

      <PageContentWrapper>
        <StyledPageContentSection>
          <Box marginBottom={5}>
            <Typography variant="contentTitle">기본 정보</Typography>
          </Box>

          <FormContainer columns={2}>
            <FormControlContainer>
              <Controller
                name="resourceType"
                control={control}
                render={({ field: { onChange, value } }) => (
                  <RadioGroupControlLabel
                    label="리소스"
                    options={resourceTypeOptions}
                    value={value}
                    onChange={onChange}
                    required
                    errorMessage={errors.resourceType?.message}
                  />
                )}
              />
            </FormControlContainer>

            <FormControlContainer>
              <Controller
                name="interfaceType"
                control={control}
                render={({ field: { onChange, value } }) => (
                  <SelectControlLabel
                    label="유형"
                    options={interfaceTypeOptions}
                    value={value}
                    onChange={onChange}
                    required
                    errorMessage={errors.interfaceType?.message}
                    placeholder="전체"
                  />
                )}
              />
            </FormControlContainer>

            <FormControlContainer>
              <Controller
                name="handlingType"
                control={control}
                render={({ field: { onChange, value } }) => (
                  <SelectControlLabel
                    label="처리구분"
                    options={handlingTypeOptions}
                    value={value}
                    onChange={onChange}
                    required
                    errorMessage={errors.handlingType?.message}
                    placeholder="전체"
                  />
                )}
              />
            </FormControlContainer>

            <FormControlContainer>
              <Controller
                name="responseType"
                control={control}
                render={({ field: { onChange, value } }) => (
                  <SelectControlLabel
                    label="처리방식"
                    options={responseTypeOptions}
                    value={value}
                    onChange={onChange}
                    required
                    errorMessage={errors.responseType?.message}
                    placeholder="전체"
                  />
                )}
              />
            </FormControlContainer>

            <FormControlContainer>
              <Controller
                name="priority"
                control={control}
                render={({ field: { onChange, value } }) => (
                  <TextFieldControlLabel
                    label="정렬순서"
                    placeholder="숫자로 입력"
                    value={value || ''}
                    onChange={onChange}
                    errorMessage={errors.priority?.message}
                  />
                )}
              />
            </FormControlContainer>

            <FormControlContainer>
              <Controller
                name="comments"
                control={control}
                render={({ field: { onChange, value } }) => (
                  <TextFieldControlLabel
                    label="설명"
                    placeholder="설명 입력(100자 이내)"
                    value={value as string}
                    onChange={onChange}
                  />
                )}
              />
            </FormControlContainer>
          </FormContainer>
        </StyledPageContentSection>

        <ExInfoTable
          tableUseForm={ExInfoFormRef}
          initialValueTable={initialValueTable}
          typeOfTable={CreateMessageTypeFieldRequestTypeEnum.MESSAGE_PROPERTY}
          titleTable="확장 정보"
        />
      </PageContentWrapper>
    </>
  );
};

export default ExInfoCreate;
