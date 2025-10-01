import { useForm, UseFormReturn } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import CheckIcon from '@mui/icons-material/Check';
import { Box, Button, Typography } from '@mui/material';

import PageTitle from '@/components/molecules/pageTitle';
import Header from '@/components/organisms/header';

import { CreateCommonCodeRequestDto } from '@/apis/generated/data-contracts';
import { useCreateCommonCode } from '@/apis/hooks/commonCode.hooks';
import FormCommonCode from '@/pages/foundation-data-manage/EIMS95107P/components/form';
import TableFieldCommonCode from '@/pages/foundation-data-manage/EIMS95107P/components/TableFormCommonCode';
import { commonCodeInitValues, createCommonCodeBreadcrumbs } from '@/pages/foundation-data-manage/EIMS95107P/const';
import {
  CommonCodeModel,
  CommonCodeModelProperty,
  CommonCodePropertyModel,
} from '@/pages/foundation-data-manage/EIMS95107P/model';
import { TCreateCommonCodeData } from '@/pages/foundation-data-manage/EIMS95107P/type';
import { paths } from '@/routes/paths';
import { Alert } from '@/utils/alert';

import { PageActionsWrapper, PageContainer, PageContentWrapper, StyledPageContentSection } from '@/styled/components';

const resolverProperties = classValidatorResolver(CommonCodePropertyModel);
const resolverDefaultForm = classValidatorResolver(CommonCodeModel);

const CreateCommonCode = () => {
  const navigate = useNavigate();

  const formCreate = useForm<CommonCodeModel>({
    resolver: resolverDefaultForm,
    values: commonCodeInitValues,
  });

  const tableUseForm = useForm<TCreateCommonCodeData>({
    resolver: resolverProperties,
    values: { formData: [] },
    mode: 'onChange',
  });

  const {
    handleSubmit,
    formState: { isDirty },
  } = formCreate;

  const getFormDataAndCheckValidation = async (
    formRef: UseFormReturn<TCreateCommonCodeData>
  ): Promise<{ formData: CommonCodeModelProperty[]; isValid: boolean }> => {
    const formData = formRef.getValues().formData as CommonCodeModelProperty[];

    const isValid = await formRef.trigger();
    return { formData, isValid };
  };

  const { mutate: createCommonCode } = useCreateCommonCode();

  const onSubmitForm = handleSubmit(async (values: CommonCodeModel) => {
    const { formData, isValid } = await getFormDataAndCheckValidation(tableUseForm);
    const dataTable = formData.map((el, i) => ({ ...el, sequence: i + 1 }));
    if (isValid) {
      const data: CreateCommonCodeRequestDto = {
        ...values,
        properties: dataTable,
      };
      createCommonCode(data, {
        onSuccess: () => {
          Alert('생성 완료', 'Info');
          navigate(paths.basicInformation.commonCode.index);
        },
        onError: (res) => {
          Alert(res.message || 'Something went wrong', 'Severe');
        },
      });
    }
  });

  return (
    <PageContainer>
      <Header>
        <PageTitle
          breadcrumbs={createCommonCodeBreadcrumbs}
          title="공통코드 등록"
        />
        <PageActionsWrapper>
          <Button
            variant="contained"
            startIcon={<CheckIcon />}
            size="large"
            disabled={!isDirty}
            onClick={onSubmitForm}
          >
            등록하기
          </Button>
        </PageActionsWrapper>
      </Header>

      <PageContentWrapper>
        <FormCommonCode formControlCommonCode={formCreate} />
        <StyledPageContentSection marginTop>
          <Box marginBottom={5}>
            <Typography variant="contentTitle">코드 상세 정보</Typography>
          </Box>
          <TableFieldCommonCode tableUseForm={tableUseForm} />
        </StyledPageContentSection>
      </PageContentWrapper>
    </PageContainer>
  );
};

export default CreateCommonCode;
