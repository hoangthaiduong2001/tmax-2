import { useEffect, useState } from 'react';
import { FormProvider, useFieldArray, useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

import { SaveAsOutlined } from '@mui/icons-material';
import { Button } from '@mui/material';

import PageContentWrapper from '@/components/molecules/pageContentWrapper';
import PageTitle from '@/components/molecules/pageTitle';
import CommonMessageTableForm from '@/components/organisms/commonMessageTableForm';
import { TMessageFieldDto } from '@/components/organisms/commonMessageTableForm/type';
import Header from '@/components/organisms/header';
import {
  checkIsAllGroupRowHasChild,
  useTableFormAction,
} from '@/components/organisms/table/tableForm/hook/useTableFormAction';

import { useSaveCommonHeaderMessage } from '@/apis/hooks/message.hooks';
import { CheckIcon } from '@/assets/icons';
import BasicInfoCommonHeaderMessage from '@/pages/foundation-data-manage/EIMS85103P/components/BasicInfoHeaderMessage';
import {
  basicInfoCommonHeaderMessageInitialValues,
  commonHeaderMessageCreateBreadcrumbs,
  initCommonHeaderMessageFormValue,
} from '@/pages/foundation-data-manage/EIMS85103P/constants';
import {
  CreateCommonMessageHeaderModel,
  createMessageHeaderResolver,
} from '@/pages/foundation-data-manage/EIMS85103P/models';
import { paths } from '@/routes/paths';
import { Alert } from '@/utils/alert';
import { removeOnlyDisplayProps } from '@/utils/helpers/format';
import useDebounceTotalLength from '@/utils/hooks/useDebounceTotalLength';

import { interfaceTypeOptions } from '@/constants/common';
import { errorMessages } from '@/constants/errorMessage';
import { PageActionsWrapper, StyledPageContentSection } from '@/styled/components';

const CommonHeaderMessageCreate = () => {
  const navigate = useNavigate();

  const [selectedSearchValue, setSelectedSearchValue] = useState<TMessageFieldDto[]>([]);

  const onChangeSelectedSearchValue = (data: TMessageFieldDto[]) => {
    setSelectedSearchValue(data);
  };

  const { mutate: saveCommonHeaderMessageExecute, isLoading: saveCommonHeaderMessageLoading } =
    useSaveCommonHeaderMessage();

  const tableUseForm = useForm<CreateCommonMessageHeaderModel>({
    resolver: createMessageHeaderResolver,
    values: {
      ...basicInfoCommonHeaderMessageInitialValues,
      formData: [],
    } as CreateCommonMessageHeaderModel,
  });

  const {
    control,
    getValues,
    setValue,
    setError,
    watch,
    formState: { isDirty },
  } = tableUseForm;

  const useFieldMethod = useFieldArray({
    control: control,
    name: 'formData',
  });

  const useTableActionRef = useTableFormAction({
    tableUseForm,
    useFieldMethod,
    fieldType: 'fieldType',
    levelFieldName: 'level',
    selectedAppendList: selectedSearchValue,
    initValue: initCommonHeaderMessageFormValue,
  });

  const tableData = watch('formData');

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
        externalAgencyCode,
        messageFields: removeOnlyDisplayProps(tableData),
        interfaceType: interfaceType === interfaceTypeOptions[0].value ? '' : interfaceType,
      },
      {
        onSuccess: (data) => {
          Alert('생성이 완료되었습니다.', 'Info');
          navigate(paths.basicInformation.commonHeaderMessage.edit.replace(':id', (data.resourceId || '').toString()));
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

  const totalLength = useDebounceTotalLength(tableData);

  useEffect(() => {
    setValue('totalLength', totalLength);
  }, [totalLength]);

  const isDisabledSaveButton = saveCommonHeaderMessageLoading || !isDirty;
  return (
    <FormProvider {...tableUseForm}>
      <Header>
        <PageTitle
          breadcrumbs={commonHeaderMessageCreateBreadcrumbs}
          title="공통헤더 메시지 등록"
        />
        <PageActionsWrapper>
          <Button
            startIcon={<CheckIcon />}
            size="large"
            disabled
          >
            등록하기
          </Button>

          <Button
            variant="contained"
            startIcon={<SaveAsOutlined />}
            size="large"
            disabled={isDisabledSaveButton}
            onClick={onClickSaveCommonHeaderMessage}
          >
            저장하기
          </Button>
        </PageActionsWrapper>
      </Header>

      <PageContentWrapper>
        <BasicInfoCommonHeaderMessage isValidation={false} />

        <StyledPageContentSection marginTop>
          <CommonMessageTableForm
            tableUseForm={tableUseForm}
            useTableAction={{
              ...useTableActionRef,
              useTableProps: {
                ...useTableActionRef.useTableProps,
                formErrors: {},
              },
            }}
            onChangeSelectedSearchValue={onChangeSelectedSearchValue} // on change append data by modal
            tableTitle="메시지 상세 정보" // the title in the top-left
            tableName="commonHeaderMessageTableCreate"
          />
        </StyledPageContentSection>
      </PageContentWrapper>
    </FormProvider>
  );
};

export default CommonHeaderMessageCreate;
