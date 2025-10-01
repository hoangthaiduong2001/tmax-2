import { useRef } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';

import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import { DeleteOutline, SaveAsOutlined } from '@mui/icons-material';
import { Box, Button, Typography } from '@mui/material';

import PageTitle from '@/components/molecules/pageTitle';
import Header from '@/components/organisms/header';
import ConfirmModal from '@/components/organisms/modals/ConfirmModal';

import {
  CreateMessageTypeFieldRequestDto,
  CreateMessageTypeFieldRequestInputTypeEnum,
  CreateMessageTypeFieldRequestTypeEnum,
  MessageTypeFieldDto,
  MessageTypeFieldTypeEnum,
  UpdateMessageTypeRequestDto,
} from '@/apis/generated/data-contracts';
import {
  useDeleteMessageType,
  useGetMessageTypeByResourceId,
  useUpdateMessageType,
} from '@/apis/hooks/messageType.hook';
import {
  exInfoMessageEditBreadcrumbs,
  initialValueTableField,
  initialValueTableMessage,
} from '@/pages/foundation-data-manage/EIMS85107P/constants';
import BasicInfoForm from '@/pages/foundation-data-manage/shared/ExtendedInformation/BasicInfoForm';
import ExInfoTable from '@/pages/foundation-data-manage/shared/ExtendedInformation/ExInfoTable';
import {
  BasicInfoModel,
  ExInfoManageTableModel,
  ExInfoModel,
} from '@/pages/foundation-data-manage/shared/ExtendedInformation/model';
import { TBasicForm, TExInfoManageData } from '@/pages/foundation-data-manage/shared/ExtendedInformation/type';
import {
  convertOptionResponseToInputValue,
  getFormDataAndCheckValidation,
  handleFormatTableData,
  transformBasicData,
} from '@/pages/foundation-data-manage/shared/ExtendedInformation/utils';
import { paths } from '@/routes/paths';
import { Alert } from '@/utils/alert';

import { BooleanString } from '@/constants/enum';
import { PageActionsWrapper, PageContentWrapper } from '@/styled/components';
import { IDialogBaseRef } from '@/types/common';

const resolverBasicInfo = classValidatorResolver(BasicInfoModel);
const resolverTable = classValidatorResolver(ExInfoManageTableModel);

const ExInfoMessageEditPage = () => {
  const params = useParams();
  const navigate = useNavigate();
  const deleteConfirmModalRef = useRef<IDialogBaseRef>(null);

  const resourceId = Number(params.id);

  const { data: messageTypeDetail, refetch: getMessageTypeDetail } = useGetMessageTypeByResourceId({
    id: resourceId,
    onError: (err) => {
      Alert(err.message || 'Something went wrong', 'Severe');
      navigate(paths.system.messageTypeExtendedInformation.index);
    },
  });

  const handleChangeData = (data: MessageTypeFieldDto): ExInfoModel => {
    return {
      ...data,
      type: data.type as keyof typeof CreateMessageTypeFieldRequestTypeEnum,
      referencingCommonCode: data.referencingCommonCode,
      mandatory: data.mandatory ? BooleanString.TRUE : BooleanString.FALSE,
      comments: data.comments ?? '',
      defaultValue: data.defaultValue ?? '',
      inputType: (data.inputType ?? '') as keyof typeof CreateMessageTypeFieldRequestInputTypeEnum,
      optionList: convertOptionResponseToInputValue(data.optionList || []),
    } as ExInfoModel;
  };

  const getMessageAndFieldProperties = (fields: MessageTypeFieldDto[]) => {
    const messageProperties = [];
    const fieldProperties = [];

    const basicInfoInitialValues: TBasicForm = {
      messageTypeName: messageTypeDetail?.messageTypeName ?? '',
      messageType: messageTypeDetail?.messageType ?? '',
      comments: messageTypeDetail?.comments ?? '',
      inUse: messageTypeDetail?.inUse ? BooleanString.TRUE : BooleanString.FALSE,
      priority: messageTypeDetail?.priority ? messageTypeDetail?.priority.toString() : '',
    };

    if (fields) {
      for (const item of fields) {
        if (item.type === MessageTypeFieldTypeEnum.MESSAGE_PROPERTY) {
          const data = handleChangeData(item);
          messageProperties.push(data);
        } else if (item.type === MessageTypeFieldTypeEnum.FIELD_PROPERTY) {
          const data = handleChangeData(item);
          fieldProperties.push(data);
        }
      }
    }

    return {
      basicInfoInitialValues,
      messageProperties,
      fieldProperties,
    };
  };

  const { messageProperties, fieldProperties, basicInfoInitialValues } = getMessageAndFieldProperties(
    messageTypeDetail?.fields || []
  );

  const {
    control,
    handleSubmit: handleSubmitBasicInfo,
    formState: { errors: basicFormErrors, isDirty: basicFormDirtyFields },
  } = useForm({ resolver: resolverBasicInfo, values: basicInfoInitialValues });

  const ExInfoMessageFormRef = useForm<TExInfoManageData>({
    resolver: resolverTable,
    mode: 'onChange',
    values: { formData: messageProperties },
  });

  const ExInfoFieldFormRef = useForm<TExInfoManageData>({
    resolver: resolverTable,
    values: { formData: fieldProperties },
    mode: 'onChange',
  });

  const { mutate: updateExInfo, isLoading: isUpdateMessageType } = useUpdateMessageType();

  const { mutate: deleteExInfo, isLoading: isDeleteMessageType } = useDeleteMessageType();

  const handleUpdateExInfMessage = handleSubmitBasicInfo(async (values) => {
    const [dataBasicForm, exInfoMessageResult, exInfoFieldResult] = await Promise.all([
      transformBasicData(values),
      getFormDataAndCheckValidation(ExInfoMessageFormRef),
      getFormDataAndCheckValidation(ExInfoFieldFormRef),
    ]);

    if (exInfoMessageResult.isValid && exInfoFieldResult.isValid) {
      const { formData: exInfoMessageData } = exInfoMessageResult;
      const { formData: exInfoFieldData } = exInfoFieldResult;

      const combinedData = [
        ...handleFormatTableData<CreateMessageTypeFieldRequestDto>(exInfoMessageData),
        ...handleFormatTableData<CreateMessageTypeFieldRequestDto>(exInfoFieldData),
      ];
      const data: UpdateMessageTypeRequestDto = {
        comments: dataBasicForm.comments,
        inUse: dataBasicForm.inUse,
        priority: dataBasicForm.priority,
        fields: combinedData,
      };

      updateExInfo(
        { data: data, resourceId: resourceId },
        {
          onError: (err) => {
            Alert(err.message || 'Something went wrong', 'Severe');
          },
          onSuccess: () => {
            Alert('업데이트가 완료되었습니다.', 'Info');
            getMessageTypeDetail();
            navigate(paths.system.messageTypeExtendedInformation.index);
          },
        }
      );
    }
  });

  const handleDeleteExInfo = () => {
    deleteConfirmModalRef.current?.show(() => {
      deleteExInfo(resourceId, {
        onSuccess: () => {
          Alert('삭제가 완료되었습니다.', 'Info');
          navigate(paths.system.messageTypeExtendedInformation.index);
        },
        onError: (err) => {
          Alert(err.message || 'Something went wrong', 'Severe');
        },
      });
    });
  };

  return (
    <>
      <Header>
        <PageTitle
          breadcrumbs={exInfoMessageEditBreadcrumbs}
          title="메시지 타입 확장정보 편집"
        />
        <PageActionsWrapper>
          <Button
            variant="contained"
            startIcon={<DeleteOutline />}
            size="large"
            color="error"
            disabled={isDeleteMessageType || isUpdateMessageType}
            onClick={handleDeleteExInfo}
          >
            삭제하기
          </Button>
          <Button
            startIcon={<SaveAsOutlined />}
            size="large"
            disabled={
              (!basicFormDirtyFields &&
                !ExInfoMessageFormRef.formState.isDirty &&
                !ExInfoFieldFormRef.formState.isDirty) ||
              isUpdateMessageType ||
              isDeleteMessageType
            }
            onClick={handleUpdateExInfMessage}
          >
            저장하기
          </Button>
        </PageActionsWrapper>
      </Header>

      <PageContentWrapper>
        <BasicInfoForm
          control={control}
          errors={basicFormErrors}
        />
        <ExInfoTable
          tableUseForm={ExInfoMessageFormRef}
          typeOfTable={MessageTypeFieldTypeEnum.MESSAGE_PROPERTY}
          initialValueTable={initialValueTableMessage}
          titleTable="메시지 확장 정보"
        />
        <ExInfoTable
          tableUseForm={ExInfoFieldFormRef}
          initialValueTable={initialValueTableField}
          typeOfTable={MessageTypeFieldTypeEnum.FIELD_PROPERTY}
          titleTable="필드 확장 정보"
        />
      </PageContentWrapper>

      <ConfirmModal
        size="xs"
        ref={deleteConfirmModalRef}
        title="저장하시겠습니까?"
        submitColor="error"
      >
        <Box
          display="flex"
          flexDirection="column"
        >
          <Typography>메시지 타입 확장정보를 삭제하시겠습니까? </Typography>
          <Typography>삭제한 메시지 타입 확장정보는 되돌릴 수 없습니다.</Typography>
        </Box>
      </ConfirmModal>
    </>
  );
};

export default ExInfoMessageEditPage;
