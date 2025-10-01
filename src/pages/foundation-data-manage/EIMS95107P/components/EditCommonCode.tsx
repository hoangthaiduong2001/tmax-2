import { useRef } from 'react';
import { useForm, UseFormReturn } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';

import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import { DeleteOutline, SaveAsOutlined } from '@mui/icons-material';
import { Box, Button, Typography } from '@mui/material';

import PageTitle from '@/components/molecules/pageTitle';
import Header from '@/components/organisms/header';
import ConfirmModal from '@/components/organisms/modals/ConfirmModal';

import { useDeleteCommonCode, useGetCommonCodeByResourceId, useUpdateCommonCode } from '@/apis/hooks/commonCode.hooks';
import FormCommonCode from '@/pages/foundation-data-manage/EIMS95107P/components/form';
import TableFieldCommonCode from '@/pages/foundation-data-manage/EIMS95107P/components/TableFormCommonCode';
import { editCommonCodeBreadcrumbs } from '@/pages/foundation-data-manage/EIMS95107P/const';
import {
  CommonCodeModel,
  CommonCodeModelProperty,
  CommonCodeModelUpdate,
  CommonCodePropertyModel,
} from '@/pages/foundation-data-manage/EIMS95107P/model';
import { TCreateCommonCodeData } from '@/pages/foundation-data-manage/EIMS95107P/type';
import { paths } from '@/routes/paths';
import { Alert } from '@/utils/alert';

import { PageActionsWrapper, PageContainer, PageContentWrapper, StyledPageContentSection } from '@/styled/components';
import { IDialogBaseRef } from '@/types/common';

const resolverProperties = classValidatorResolver(CommonCodePropertyModel);
const resolverDefaultForm = classValidatorResolver(CommonCodeModel);

const EditCommonCode = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const confirmModalRef = useRef<IDialogBaseRef>(null);

  const { data: getCommonCodeByResourceId } = useGetCommonCodeByResourceId({
    resourceId: Number(id),
    onError: () => {
      Alert(`Not Found Data With Resource ID: ${id}`, 'Warning');

      navigate(paths.basicInformation.commonCode.index, {
        replace: true,
      });
    },
  });

  const formUpdate = useForm<CommonCodeModel>({
    resolver: resolverDefaultForm,
    mode: 'onChange',
    values: getCommonCodeByResourceId as CommonCodeModel,
  });

  const tableUseForm = useForm<TCreateCommonCodeData>({
    resolver: resolverProperties,
    values: { formData: getCommonCodeByResourceId?.properties as CommonCodeModelProperty[] },
    mode: 'onChange',
  });

  const {
    handleSubmit,
    formState: { isDirty },
  } = formUpdate;

  const getFormDataAndCheckValidation = async (
    formRef: UseFormReturn<TCreateCommonCodeData>
  ): Promise<{ formData: CommonCodeModelProperty[]; isValid: boolean }> => {
    const formData = formRef.getValues().formData as CommonCodeModelProperty[];

    const isValid = await formRef.trigger();
    return { formData, isValid };
  };

  const { mutate: updateCommonCode } = useUpdateCommonCode({ resourceId: Number(id) });
  const { mutate: deleteCommonCode } = useDeleteCommonCode();

  const onSubmitForm = handleSubmit(async (values: CommonCodeModelUpdate) => {
    const { formData, isValid } = await getFormDataAndCheckValidation(tableUseForm);
    if (isValid) {
      const dataTable = formData.map((el, i) => ({ ...el, sequence: i + 1 }));
      const data: CommonCodeModelUpdate = {
        ...values,
        properties: dataTable,
      };

      updateCommonCode(data, {
        onSuccess: () => {
          Alert('저장이 완료되었습니다', 'Info');
          navigate(paths.basicInformation.commonCode.index);
        },
        onError: (res) => {
          Alert(res.message || '문제가 발생했습니다.', 'Severe');
        },
      });
    }
  });

  const handleDeleteCommonCode = () => {
    confirmModalRef.current?.show(() => {
      if (id) {
        deleteCommonCode(Number(id), {
          onSuccess: () => {
            Alert('삭제가 완료되었습니다.', 'Info');
            navigate(paths.basicInformation.commonCode.index);
          },
          onError: (res) => {
            Alert(res.message || '문제가 발생했습니다.', 'Severe');
          },
        });
      }
    });
  };

  return (
    <PageContainer>
      <Header>
        <PageTitle
          breadcrumbs={editCommonCodeBreadcrumbs}
          title="공통코드 편집"
        />
        <PageActionsWrapper>
          {!getCommonCodeByResourceId?.base && (
            <Button
              variant="contained"
              startIcon={<DeleteOutline />}
              size="large"
              color="error"
              onClick={handleDeleteCommonCode}
            >
              삭제하기
            </Button>
          )}
          <Button
            variant="contained"
            startIcon={<SaveAsOutlined />}
            size="large"
            disabled={!isDirty && !tableUseForm.formState.isDirty}
            onClick={onSubmitForm}
          >
            저장하기
          </Button>
        </PageActionsWrapper>
      </Header>

      <PageContentWrapper>
        <FormCommonCode
          formControlCommonCode={formUpdate}
          isBaseCommonCode={getCommonCodeByResourceId?.base}
        />
        <StyledPageContentSection marginTop>
          <Box marginBottom={5}>
            <Typography variant="contentTitle">코드 상세 정보</Typography>
          </Box>
          <TableFieldCommonCode tableUseForm={tableUseForm} />
        </StyledPageContentSection>
      </PageContentWrapper>
      <ConfirmModal
        size="xs"
        ref={confirmModalRef}
        title="삭제하시겠습니까?"
        submitLabel="삭제"
        submitColor="error"
      >
        공통코드를 삭제하시겠습니까? <br />
        삭제한 공통코드는 되돌릴 수 없습니다.
      </ConfirmModal>
    </PageContainer>
  );
};

export default EditCommonCode;
