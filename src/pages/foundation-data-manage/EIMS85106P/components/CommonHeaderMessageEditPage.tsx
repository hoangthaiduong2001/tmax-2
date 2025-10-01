import { useEffect, useMemo, useRef, useState } from 'react';
import { FormProvider, useFieldArray, useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';

import { SaveAsOutlined } from '@mui/icons-material';
import { Button } from '@mui/material';

import PageTitle from '@/components/molecules/pageTitle';
import CommonMessageTableForm from '@/components/organisms/commonMessageTableForm';
import { TMessageFieldDto } from '@/components/organisms/commonMessageTableForm/type';
import DetailResponseModule from '@/components/organisms/detailResponseModule';
import Header from '@/components/organisms/header';
import { formatRepeatType } from '@/components/organisms/message/utils';
import ConfirmModal from '@/components/organisms/modals/ConfirmModal';
import {
  checkIsAllGroupRowHasChild,
  useTableFormAction,
} from '@/components/organisms/table/tableForm/hook/useTableFormAction';

import { ErrorResponseDto, MessageDetailStateEnum, UpdateMessageRequestDto } from '@/apis/generated/data-contracts';
import {
  useGetMessageByResourceId,
  useGetValidateMessageByResourceId,
  useRegistMessage as useRegisterCommonHeaderMessage,
  useSaveCommonHeaderMessage,
  useUpdateCommonHeaderMessage,
} from '@/apis/hooks/message.hooks';
import { CheckIcon } from '@/assets/icons';
import BasicInfoCommonHeaderMessage from '@/pages/foundation-data-manage/EIMS85103P/components/BasicInfoHeaderMessage';
import {
  basicInfoCommonHeaderMessageInitialValues,
  initCommonHeaderMessageFormValue,
} from '@/pages/foundation-data-manage/EIMS85103P/constants';
import {
  CreateCommonMessageHeaderModel,
  createMessageHeaderResolver,
} from '@/pages/foundation-data-manage/EIMS85103P/models';
import { commonHeaderMessageEditBreadcrumbs } from '@/pages/foundation-data-manage/EIMS85106P/constants';
import { paths } from '@/routes/paths';
import { Alert } from '@/utils/alert';
import { convertBooleanString, overrideDefaultValue, removeOnlyDisplayProps } from '@/utils/helpers/format';
import { setFieldErrorMessageFn } from '@/utils/helpers/setError';
import useDebounceTotalLength from '@/utils/hooks/useDebounceTotalLength';

import { interfaceTypeOptions } from '@/constants/common';
import { BooleanString } from '@/constants/enum';
import { errorMessages } from '@/constants/errorMessage';
import { PageActionsWrapper, PageContentWrapper, StyledPageContentSection } from '@/styled/components';
import { IDialogBaseRef } from '@/types/common';

const CommonHeaderMessageEdit = () => {
  const navigate = useNavigate();
  const params = useParams();

  const [resource, setResource] = useState<{ id?: number; forceRefetchKey: string }>({
    id: Number(params.id) || undefined,
    forceRefetchKey: new Date().toISOString(),
  });

  const confirmModalRef = useRef<IDialogBaseRef>(null);

  const [selectedSearchValue, setSelectedSearchValue] = useState<TMessageFieldDto[]>([]);

  const onChangeSelectedSearchValue = (data: TMessageFieldDto[]) => {
    setSelectedSearchValue(data);
  };

  const { data: detailCommonHeaderMessageData, isFetching: isFetchingCommonHeaderMessageData } =
    useGetMessageByResourceId({
      resourceId: Number(resource.id),
      forceRefetchKey: resource.forceRefetchKey,
      onError: (error) => {
        Alert(error?.message || 'Something went wrong!', 'Warning');

        navigate(paths.basicInformation.commonHeaderMessage.index, {
          replace: true,
        });
      },
    });

  const { mutate: updateCommonHeaderMessageExecute, isLoading: updateCommonHeaderMessageLoading } =
    useUpdateCommonHeaderMessage();

  const { mutate: saveCommonHeaderMessageExecute, isLoading: saveCommonHeaderMessageLoading } =
    useSaveCommonHeaderMessage();

  const { mutate: registerCommonHeaderMessageExecute, isLoading: registerCommonHeaderMessageLoading } =
    useRegisterCommonHeaderMessage();

  const { data: validateData } = useGetValidateMessageByResourceId({
    resourceId: params.id,
    onError: (res) => {
      Alert(res.message || 'Something went wrong', 'Severe');
    },
  });

  const formatData = useMemo(() => {
    const { messageFields = [] } = detailCommonHeaderMessageData || {};

    return messageFields?.map((data) => {
      const {
        encryption,
        mask,
        arraySize,
        decimalSize,
        defaultValue,
        length,
        logicalName,
        physicalName,
        fieldType,
        level,
        sequence,
      } = data;

      return {
        level,
        sequence,
        physicalName: physicalName || '',
        logicalName: logicalName || '',
        fieldType: fieldType || '',
        length: length || '',
        decimalSize: decimalSize || '',
        defaultValue: defaultValue || '',
        repeatType: formatRepeatType(arraySize || ''),
        arraySize: arraySize || '',
        mask: String(mask ?? ''),
        encryption: String(encryption ?? ''),
        metaCheck: '',
      };
    });
  }, [JSON.stringify(detailCommonHeaderMessageData?.messageFields)]);

  const tableUseForm = useForm<CreateCommonMessageHeaderModel>({
    resolver: createMessageHeaderResolver,
    values: {
      ...basicInfoCommonHeaderMessageInitialValues,
      formData: [],
    } as CreateCommonMessageHeaderModel,
    mode: 'onChange',
  });

  const {
    control,
    getValues,
    setValue,
    setError,
    reset,
    watch,
    handleSubmit,
    formState: { isDirty, isValid },
  } = tableUseForm;

  useEffect(() => {
    const basicFormValue = overrideDefaultValue(basicInfoCommonHeaderMessageInitialValues, {
      ...detailCommonHeaderMessageData,
      inUse: detailCommonHeaderMessageData?.inUse === false ? BooleanString.FALSE : BooleanString.TRUE,
    });

    let totalLength = 0;

    for (let i = 0; i < formatData?.length; i++) {
      const lengthValue = formatData[i]?.length;

      if (new RegExp(/^[0-9]+$/).test(lengthValue)) {
        totalLength += +(lengthValue || 0);
        continue;
      }
    }

    reset(
      {
        ...basicFormValue,
        totalLength: String(totalLength || ''),
        formData: formatData,
      },
      { keepErrors: true }
    );
  }, [JSON.stringify(formatData), JSON.stringify(detailCommonHeaderMessageData)]);

  const useFieldMethod = useFieldArray({
    control: control,
    name: 'formData',
  });

  const useTableAction = useTableFormAction({
    tableUseForm,
    useFieldMethod,
    fieldType: 'fieldType',
    levelFieldName: 'level',
    selectedAppendList: selectedSearchValue,
    initValue: initCommonHeaderMessageFormValue,
  });

  const tableData = watch('formData');

  const totalLength = useDebounceTotalLength(tableData);

  const onClickUpdateCommonMessage = () => {
    const formData = getValues();
    const tableData = formData.formData;

    const isAllGroupTypeHasChild = checkIsAllGroupRowHasChild(tableData, 'level', 'fieldType', true);

    if (isAllGroupTypeHasChild.length) {
      return;
    }

    if (formData.interfaceType === interfaceTypeOptions[0].value) {
      formData.interfaceType = '';
    }

    const { comments, externalAgencyCode, inUse, interfaceType, name } = formData;

    updateCommonHeaderMessageExecute(
      {
        resourceId: Number(resource.id),
        data: {
          ...(detailCommonHeaderMessageData as UpdateMessageRequestDto),
          name,
          comments,
          externalAgencyCode,
          interfaceType,
          inUse: convertBooleanString(inUse),
          messageFields: removeOnlyDisplayProps(tableData),
        },
      },
      {
        onSuccess: () => {
          Alert('저장이 완료되었습니다.', 'Info');

          navigate(paths.basicInformation.commonHeaderMessage.index, {
            replace: true,
          });
        },

        onError: (err) => {
          if (err.errorCode === 'SYS_000') {
            Alert(err.message || 'Something went wrong!', 'Severe');
            return;
          }

          setFieldErrorMessageFn({
            error: err,
            setBasicInfoError: setError,
            setTableMessageError: setError,
            type: 'HEADER',
          });
        },
      }
    );
  };

  const onClickSaveCommonHeaderMessage = () => {
    const formValue = getValues();

    const { comments, externalAgencyCode, inUse, interfaceType, messageId, name, formData: tableData } = formValue;

    if (!messageId) {
      setError('messageId', { message: errorMessages.required, type: 'validate' });
      return;
    }

    const isAllGroupTypeHasChild = checkIsAllGroupRowHasChild(tableData, 'level', 'fieldType', true);

    if (isAllGroupTypeHasChild.length) {
      return;
    }

    saveCommonHeaderMessageExecute(
      {
        name,
        inUse,
        comments,
        messageId,
        resourceId: resource?.id,
        externalAgencyCode,
        messageFields: removeOnlyDisplayProps(tableData),
        interfaceType: interfaceType === interfaceTypeOptions[0].value ? '' : interfaceType,
      },
      {
        onSuccess: (data) => {
          setResource({ id: data.resourceId, forceRefetchKey: new Date().toISOString() });
          Alert('저장이 완료되었습니다.', 'Info');
        },

        onError: (err) => {
          if (err.errorCode === 'MSG_000' && !!err.message) {
            setError('messageId', { message: err.message });
            return;
          }

          if (err.message) {
            Alert(err.message || 'Something went wrong!', 'Severe');
          }
        },
      }
    );
  };
  const [errorData, setErrorData] = useState<ErrorResponseDto>();

  const onClickRegisterCommonHeaderMessage = () => {
    if (resource.id) {
      registerCommonHeaderMessageExecute(
        { resourceId: resource.id },
        {
          onSuccess: () => {
            Alert('등록이 완료되었습니다.', 'Info');
            navigate(paths.basicInformation.commonHeaderMessage.index, {
              replace: true,
            });
          },
          onError: (err) => {
            if (err.errorCode === 'SYS_000') {
              setError('formData.0.physicalName', { message: errorMessages.required, type: 'validate' });
            }

            setErrorData(err);

            setFieldErrorMessageFn({
              error: err,
              setBasicInfoError: setError,
              setTableMessageError: setError,
              type: 'HEADER',
            });
          },
        }
      );
    }
  };

  const isDisabledRegisterButton =
    registerCommonHeaderMessageLoading ||
    saveCommonHeaderMessageLoading ||
    resource.id === undefined ||
    !isValid ||
    isDirty ||
    isFetchingCommonHeaderMessageData;

  const isDisabledSaveButton =
    saveCommonHeaderMessageLoading ||
    registerCommonHeaderMessageLoading ||
    !isDirty ||
    isFetchingCommonHeaderMessageData;

  const isDisabledUpdateButton = updateCommonHeaderMessageLoading || !isDirty || isFetchingCommonHeaderMessageData;

  const renderUpdateButton = ({ disabled = false, state }: { disabled?: boolean; state: MessageDetailStateEnum }) => (
    <Button
      variant="contained"
      startIcon={<SaveAsOutlined />}
      size="large"
      disabled={disabled}
      onClick={
        state === MessageDetailStateEnum.REGISTERED ? onClickUpdateCommonMessage : onClickSaveCommonHeaderMessage
      }
    >
      저장하기
    </Button>
  );

  const renderRegisterButton = ({ disabled = false }: { disabled?: boolean }) => (
    <Button
      startIcon={<CheckIcon />}
      size="large"
      disabled={disabled}
      onClick={handleSubmit(onClickRegisterCommonHeaderMessage)}
    >
      등록하기
    </Button>
  );

  const renderHeaderButton = () => {
    if (detailCommonHeaderMessageData?.state === MessageDetailStateEnum.REGISTERED) {
      return <>{renderUpdateButton({ disabled: isDisabledUpdateButton, state: MessageDetailStateEnum.REGISTERED })}</>;
    }

    return (
      <>
        {renderRegisterButton({ disabled: isDisabledRegisterButton })}
        {renderUpdateButton({ disabled: isDisabledSaveButton, state: MessageDetailStateEnum.SAVED })}
      </>
    );
  };

  useEffect(() => {
    setValue('totalLength', totalLength);
  }, [totalLength]);

  useEffect(() => {
    if (
      detailCommonHeaderMessageData?.state === MessageDetailStateEnum.DELETED ||
      resource.id === undefined ||
      resource.id === null
    ) {
      Alert('Message not found', 'Severe');
      navigate(paths.basicInformation.commonHeaderMessage.index, {
        replace: true,
      });
    }
  }, []);

  return (
    <FormProvider {...tableUseForm}>
      <Header>
        <PageTitle
          breadcrumbs={commonHeaderMessageEditBreadcrumbs}
          title="공통헤더 메시지 편집"
        />
        <PageActionsWrapper>{renderHeaderButton()}</PageActionsWrapper>
      </Header>

      <PageContentWrapper>
        <BasicInfoCommonHeaderMessage>
          <DetailResponseModule errorData={errorData?.args?.[0] || validateData} />
        </BasicInfoCommonHeaderMessage>

        <StyledPageContentSection marginTop>
          <CommonMessageTableForm
            tableUseForm={tableUseForm}
            useTableAction={useTableAction}
            onChangeSelectedSearchValue={onChangeSelectedSearchValue}
            tableTitle="메시지 상세 정보"
            tableName="commonHeaderMessageTableEdit"
          />
        </StyledPageContentSection>
      </PageContentWrapper>

      <ConfirmModal
        size="xs"
        ref={confirmModalRef}
        title="삭제하시겠습니까?"
        cancelLabel="닫기"
        submitLabel="삭제"
        submitColor="error"
      >
        공통헤더 메시지를 삭제하시겠습니까? 삭제한 공통헤더 메시지는 되돌릴 수 없습니다
      </ConfirmModal>
    </FormProvider>
  );
};

export default CommonHeaderMessageEdit;
