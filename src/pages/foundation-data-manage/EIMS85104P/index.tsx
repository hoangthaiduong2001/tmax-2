import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import { Check } from '@mui/icons-material';
import { Button } from '@mui/material';

import PageTitle from '@/components/molecules/pageTitle';
import Header from '@/components/organisms/header';

import {
  CreateMessageTypeFieldRequestDto,
  CreateMessageTypeFieldRequestTypeEnum,
  CreateMessageTypeRequestDto,
} from '@/apis/generated/data-contracts';
import { useCreateMessageType } from '@/apis/hooks/messageType.hook';
import {
  basicInfoInitialValues,
  exInfoMessageCreateBreadcrumbs,
  initialValueTableField,
  initialValueTableMessage,
} from '@/pages/foundation-data-manage/EIMS85104P/constants';
import BasicInfoForm from '@/pages/foundation-data-manage/shared/ExtendedInformation/BasicInfoForm';
import ExInfoTable from '@/pages/foundation-data-manage/shared/ExtendedInformation/ExInfoTable';
import {
  BasicInfoModel,
  ExInfoManageTableModel,
} from '@/pages/foundation-data-manage/shared/ExtendedInformation/model';
import { TExInfoManageData } from '@/pages/foundation-data-manage/shared/ExtendedInformation/type';
import {
  getFormDataAndCheckValidation,
  handleFormatTableData,
  transformBasicData,
} from '@/pages/foundation-data-manage/shared/ExtendedInformation/utils';
import { paths } from '@/routes/paths';
import { Alert } from '@/utils/alert';
import { useGetOptionsByCommonCode } from '@/utils/hooks/useGetOptionsByCommonCode';

import { PageActionsWrapper, PageContentWrapper } from '@/styled/components';
import { ECommonCodeByCode } from '@/types/common';

const resolver = classValidatorResolver(BasicInfoModel);

const resolverTable = classValidatorResolver(ExInfoManageTableModel);

const CreateExInfoMessage = () => {
  const navigate = useNavigate();

  const {
    control,
    handleSubmit: handleSubmitBasicInfo,
    formState: { errors, isDirty: basicInfoFormDirty },
  } = useForm({ resolver, values: basicInfoInitialValues });

  const ExInfoMEssageFormRef = useForm<TExInfoManageData>({
    resolver: resolverTable,
    values: { formData: [] },
    mode: 'onChange',
  });

  const ExInfoFieldFormRef = useForm<TExInfoManageData>({
    resolver: resolverTable,
    values: { formData: [] },
    mode: 'onChange',
  });

  const messageTypeList = useGetOptionsByCommonCode({
    code: ECommonCodeByCode.MESSAGE_TYPE,
    useDefaultError: true,
  });

  const { mutate: createMessageType, isLoading: isCreateMessageType } = useCreateMessageType();

  const handleFormSubmit = handleSubmitBasicInfo(async (values) => {
    const [dataBasicForm, exInfoMessageResult, exInfoFieldResult] = await Promise.all([
      transformBasicData(values),
      getFormDataAndCheckValidation(ExInfoMEssageFormRef),
      getFormDataAndCheckValidation(ExInfoFieldFormRef),
    ]);

    if (exInfoMessageResult.isValid && exInfoFieldResult.isValid) {
      const { formData: exInfoMessageData } = exInfoMessageResult;
      const { formData: exInfoFieldData } = exInfoFieldResult;

      const combinedData: CreateMessageTypeFieldRequestDto[] = [
        ...handleFormatTableData<CreateMessageTypeFieldRequestDto>(exInfoMessageData),
        ...handleFormatTableData<CreateMessageTypeFieldRequestDto>(exInfoFieldData),
      ];

      const data: CreateMessageTypeRequestDto = {
        ...dataBasicForm,
        fields: combinedData,
        messageType: dataBasicForm?.messageType || '',
      };

      createMessageType(data, {
        onSuccess: () => {
          Alert('새로운 생성이 완료되었습니다.', 'Info');
          navigate(paths.system.messageTypeExtendedInformation.index);
        },
        onError(error) {
          Alert(error.message || 'Something went wrong', 'Severe');
        },
      });
    }
  });

  return (
    <>
      <Header>
        <PageTitle
          breadcrumbs={exInfoMessageCreateBreadcrumbs}
          title="메시지 타입 확장정보 등록"
        />
        <PageActionsWrapper>
          <Button
            startIcon={<Check />}
            size="large"
            onClick={handleFormSubmit}
            disabled={!basicInfoFormDirty || isCreateMessageType}
          >
            등록하기
          </Button>
        </PageActionsWrapper>
      </Header>

      <PageContentWrapper>
        <BasicInfoForm
          messageTypeList={messageTypeList}
          control={control}
          errors={errors}
        />
        <ExInfoTable
          tableUseForm={ExInfoMEssageFormRef}
          initialValueTable={initialValueTableMessage}
          typeOfTable={CreateMessageTypeFieldRequestTypeEnum.MESSAGE_PROPERTY}
          titleTable="메시지 확장 정보"
        />
        <ExInfoTable
          tableUseForm={ExInfoFieldFormRef}
          initialValueTable={initialValueTableField}
          typeOfTable={CreateMessageTypeFieldRequestTypeEnum.FIELD_PROPERTY}
          titleTable="필드 확장 정보"
        />
      </PageContentWrapper>
    </>
  );
};

export default CreateExInfoMessage;
