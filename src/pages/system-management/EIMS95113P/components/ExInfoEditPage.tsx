import { useRef } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';

import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import { DeleteOutline, SaveAsOutlined } from '@mui/icons-material';
import { Box, Button, Typography } from '@mui/material';

import RadioGroupControlLabel from '@/components/molecules/formControls/RadioGroupControlLabel';
import SelectControlLabel from '@/components/molecules/formControls/SelectControlLabel';
import TextFieldControlLabel from '@/components/molecules/formControls/TextFieldControlLabel';
import PageTitle from '@/components/molecules/pageTitle';
import Header from '@/components/organisms/header';
import ConfirmModal from '@/components/organisms/modals/ConfirmModal';

import {
  CreateExtensionPropertyDataDto,
  CreateExtensionPropertyFieldRequestDto,
  CreateMessageTypeFieldRequestInputTypeEnum,
  CreateMessageTypeFieldRequestTypeEnum,
  ExtensionPropertyResourceTypeEnum,
  MessageTypeFieldInputTypeEnum,
  MessageTypeFieldTypeEnum,
  UpdateExtensionPropertyRequestDto,
  UpdateExtensionPropertyRequestResourceTypeEnum,
} from '@/apis/generated/data-contracts';
import {
  useDeleteExtensionProperty,
  useGetExtensionPropertyByResourceId,
  useUpdateExtensionProperty,
} from '@/apis/hooks/extensionProperty.hooks';
import ExInfoTable from '@/pages/foundation-data-manage/shared/ExtendedInformation/ExInfoTable';
import { ExInfoManageTableModel, ExInfoModel } from '@/pages/foundation-data-manage/shared/ExtendedInformation/model';
import { TExInfoManageData } from '@/pages/foundation-data-manage/shared/ExtendedInformation/type';
import {
  convertOptionResponseToInputValue,
  getFormDataAndCheckValidation,
  handleFormatTableData,
} from '@/pages/foundation-data-manage/shared/ExtendedInformation/utils';
import { initialValueTable } from '@/pages/system-management/EIMS95108P/const';
import { ExtensionPropertyModel } from '@/pages/system-management/EIMS95108P/types';
import { exInfoEditBreadcrumb, resourceTypeOptions } from '@/pages/system-management/EIMS95113P/const';
import { StyledComponentWrapper } from '@/pages/system-management/EIMS95113P/styled';
import { paths } from '@/routes/paths';
import { Alert } from '@/utils/alert';
import { useGetOptionsByCommonCode } from '@/utils/hooks/useGetOptionsByCommonCode';

import { BooleanString } from '@/constants/enum';
import { notificationMessages } from '@/constants/message';
import { FormContainer, FormControlContainer, PageActionsWrapper, PageContentWrapper } from '@/styled/components';
import { ECommonCodeByCode, IDialogBaseRef } from '@/types/common';

const resolverForm = classValidatorResolver(ExtensionPropertyModel);

const resolverTable = classValidatorResolver(ExInfoManageTableModel);

const ExInfoEdit = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const confirmModalRef = useRef<IDialogBaseRef>(null);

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

  const { data: detailData } = useGetExtensionPropertyByResourceId({
    resourceId: Number(id),
    onError: () => {
      Alert(`Not Found Data With Resource ID: ${id}`, 'Warning');

      navigate(paths.system.extendedInformation.index, {
        replace: true,
      });
    },
  });

  const { mutate: updateExtensionProperty } = useUpdateExtensionProperty({ resourceId: Number(id) });

  const { mutate: deleteProperty, isLoading } = useDeleteExtensionProperty();

  const handleDeleteProperty = () => {
    confirmModalRef.current?.show(() => {
      if (id) {
        deleteProperty(Number(id), {
          onSuccess: () => {
            Alert(notificationMessages.deleteSuccess, 'Info');
            navigate(paths.system.extendedInformation.index);
          },
          onError: (res) => {
            Alert(res.message || '문제가 발생했습니다.', 'Severe');
          },
        });
      }
    });
  };

  const {
    control,
    handleSubmit: handleSubmitForm,
    formState: { errors, isDirty: isDirtyForm },
  } = useForm<CreateExtensionPropertyDataDto>({
    resolver: resolverForm,
    values: {
      resourceType: ExtensionPropertyResourceTypeEnum[detailData?.resourceType as string],
      interfaceType: detailData?.interfaceType === '*' ? 'all' : (detailData?.interfaceType as string),
      handlingType: detailData?.handlingType === '*' ? 'all' : (detailData?.handlingType as string),
      responseType: detailData?.responseType === '*' ? 'all' : (detailData?.responseType as string),
      priority: detailData?.priority,
      comments: detailData?.comments,
    },
  });

  const fieldDetail = detailData?.fields?.map((item) => ({
    type: MessageTypeFieldTypeEnum.FIELD_PROPERTY as keyof typeof CreateMessageTypeFieldRequestTypeEnum,
    code: item.code,
    name: item.name,
    referencingCommonCode: item.referencingCommonCode,
    optionList: convertOptionResponseToInputValue(item.optionList || []),
    comments: item.comments ?? '',
    // TODO: Re-check inputType field with BE
    inputType: (item.inputType
      ? MessageTypeFieldInputTypeEnum[item.inputType]
      : MessageTypeFieldInputTypeEnum.TEXT) as keyof typeof CreateMessageTypeFieldRequestInputTypeEnum,
    defaultValue: item.defaultValue ?? '',
    mandatory: item.mandatory ? BooleanString.TRUE : BooleanString.FALSE,
  })) as ExInfoModel[];

  const ExInfoFormRef = useForm<TExInfoManageData>({
    resolver: resolverTable,
    values: {
      formData: fieldDetail,
    },
    mode: 'onChange',
  });

  const handleUpdateExInfo = handleSubmitForm(async (values) => {
    const [dataBasicForm, exInfoResult] = await Promise.all([
      {
        ...values,
        interfaceType: detailData?.interfaceType === 'all' ? '*' : (detailData?.interfaceType as string),
        handlingType: detailData?.handlingType === 'all' ? '*' : (detailData?.handlingType as string),
        responseType: detailData?.responseType === 'all' ? '*' : (detailData?.responseType as string),
        // TODO: Re-check resourceType field with BE
        resourceType: values.resourceType
          ? UpdateExtensionPropertyRequestResourceTypeEnum[values.resourceType]
          : UpdateExtensionPropertyRequestResourceTypeEnum.INTERFACE,
        priority: Number(values.priority),
      },
      getFormDataAndCheckValidation(ExInfoFormRef),
    ]);

    if (exInfoResult.isValid) {
      const { formData: exInfoData } = exInfoResult;

      const combinedData = [...handleFormatTableData<CreateExtensionPropertyFieldRequestDto>(exInfoData)];

      const data: UpdateExtensionPropertyRequestDto = {
        ...dataBasicForm,
        fields: combinedData,
      };

      updateExtensionProperty(data, {
        onSuccess() {
          Alert(notificationMessages.saveSuccess, 'Info');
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
          breadcrumbs={exInfoEditBreadcrumb}
          title="확장정보 편집"
        />
        <PageActionsWrapper>
          <Button
            variant="contained"
            startIcon={<DeleteOutline />}
            color="error"
            size="large"
            onClick={handleDeleteProperty}
            disabled={isLoading}
          >
            삭제하기
          </Button>
          <Button
            variant="contained"
            startIcon={<SaveAsOutlined />}
            size="large"
            onClick={handleUpdateExInfo}
            disabled={!isDirtyForm}
          >
            저장하기
          </Button>
        </PageActionsWrapper>
      </Header>

      <PageContentWrapper>
        <StyledComponentWrapper>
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
                    value={value || resourceTypeOptions[0].value}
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
                    value={value || interfaceTypeOptions[0].value}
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
                    value={value || handlingTypeOptions[0].value}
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
                    value={value || responseTypeOptions[0].value}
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
                    placeholder="설명 입력"
                    value={value as string}
                    onChange={onChange}
                  />
                )}
              />
            </FormControlContainer>
          </FormContainer>
        </StyledComponentWrapper>

        <ExInfoTable
          tableUseForm={ExInfoFormRef}
          initialValueTable={initialValueTable}
          typeOfTable={CreateMessageTypeFieldRequestTypeEnum.MESSAGE_PROPERTY}
          titleTable="확장 정보"
        />

        <ConfirmModal
          size="xs"
          ref={confirmModalRef}
          title="확인하다"
          submitLabel="삭제"
        >
          삭제하시겠습니까?
        </ConfirmModal>
      </PageContentWrapper>
    </>
  );
};

export default ExInfoEdit;
