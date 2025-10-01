import { useEffect, useMemo } from 'react';
import { Controller, useForm } from 'react-hook-form';

import { RestartAlt, SaveAsOutlined } from '@mui/icons-material';
import { Box, Button, Typography } from '@mui/material';

import SelectControlLabel from '@/components/molecules/formControls/SelectControlLabel';
import LastModifyInfo from '@/components/molecules/lastModifyInfo';
import PageTitle from '@/components/molecules/pageTitle';
import Header from '@/components/organisms/header';

import { BusinessSystemCategoryDto } from '@/apis/generated/data-contracts';
import {
  useComposeBusinessSystemStructure,
  useGetBusinessSystemStructure,
} from '@/apis/hooks/businessSystemStructure.hooks';
import BusinessSystemTable from '@/pages/system-management/EIMS95103P/BusinessSysTemTable';
import {
  businessSettingInitValues,
  businessStageOptions,
  businessSystemBreadcrumb,
  TCreateCommonHeaderBusinessData,
} from '@/pages/system-management/EIMS95103P/const';
import { BusinessSystemModel, updateBusinessSystemResolver } from '@/pages/system-management/EIMS95103P/types';
import { Alert } from '@/utils/alert';
import { convertToFullDateTime } from '@/utils/helpers/date';

import { notificationMessages } from '@/constants/message';
import {
  FormContainer,
  FormControlContainer,
  PageActionsWrapper,
  PageContentWrapper,
  StyledPageContentSection,
} from '@/styled/components';

const BusinessSystemSetting = () => {
  const { setValue, control, watch } = useForm({
    defaultValues: businessSettingInitValues,
  });

  const { data, refetch } = useGetBusinessSystemStructure({
    onError: (res) => {
      Alert(res.message || 'Something went wrong', 'Severe');
    },
  });

  const businessStage = Number(watch('businessDropdownStage'));

  const formatDataTable = useMemo((): BusinessSystemModel[] => {
    if (!data?.categoryList) {
      return [];
    }

    const modifiedList = data.categoryList.map((item) => {
      const { code = ' ', comments = '', name = '', resourceId = '' } = item;

      return {
        code,
        comments,
        name,
        resourceId: resourceId + '',
      };
    });

    const displayList = modifiedList.slice(0, businessStage);

    if (businessStage > data.categoryList.length) {
      const missingItemsCount = businessStage - data.categoryList.length;
      for (let i = 0; i < missingItemsCount; i++) {
        displayList.push({
          resourceId: '',
          name: '',
          code: '',
          comments: '',
        });
      }
    }

    return displayList;
  }, [data, businessStage]);

  const formatDataFn = (data: BusinessSystemModel[]): BusinessSystemCategoryDto[] | undefined => {
    if (data.length) {
      return data.map((item) => {
        const { resourceId, name, code, comments, level } = item;
        return {
          resourceId: resourceId ? +resourceId : undefined,
          name,
          code: code || undefined,
          comments: comments || undefined,
          level,
        };
      }) as BusinessSystemCategoryDto[];
    }

    return undefined;
  };

  const tableUseForm = useForm<TCreateCommonHeaderBusinessData>({
    resolver: updateBusinessSystemResolver,
    values: { formData: formatDataTable },
    mode: 'onChange',
  });

  const {
    getValues: tableGetValues,
    trigger: tableTrigger,
    reset: tableReset,
    handleSubmit: tableHandleSubmit,
    formState: { isDirty: isTableDirty, errors: tableError, isValid: tableFormValid, dirtyFields },
  } = tableUseForm;

  const { mutate: updateExtensionProperty } = useComposeBusinessSystemStructure();
  const onSubmitForm = () => {
    const formData = tableGetValues('formData');

    formData.map((item, index) => {
      item.level = index + 1;
    });

    updateExtensionProperty(
      {
        level: businessStage,
        categories: formatDataFn(formData),
      },
      {
        onError(res) {
          Alert(res.message || 'Something went wrong', 'Severe');
        },
        onSuccess() {
          Alert(notificationMessages.saveSuccess, 'Info');
        },
      }
    );
  };

  const handleResetForm = () => {
    tableReset({ formData: formatDataTable });
    setValue('businessDropdownStage', (data?.categoryList?.length || 1) + '');
  };

  useEffect(() => {
    setValue('businessDropdownStage', (data?.categoryList?.length || 1) + '');
  }, [data?.categoryList?.length]);

  return (
    <>
      <Header>
        <PageTitle
          breadcrumbs={businessSystemBreadcrumb}
          title="업무시스템체계 설정"
          isShowBackIcon={false}
        />
        <PageActionsWrapper>
          <Button
            variant="contained"
            startIcon={<RestartAlt />}
            size="large"
            onClick={handleResetForm}
            disabled={formatDataTable.length === data?.categoryList?.length && !isTableDirty}
            color="secondary"
          >
            초기화
          </Button>
          <Button
            variant="contained"
            startIcon={<SaveAsOutlined />}
            size="large"
            onClick={tableHandleSubmit(onSubmitForm)}
            disabled={formatDataTable.length === data?.categoryList?.length && !isTableDirty}
          >
            저장하기
          </Button>
        </PageActionsWrapper>
      </Header>

      <PageContentWrapper>
        <StyledPageContentSection>
          <Typography variant="contentTitle">단계 설정</Typography>
          <Box marginTop={5}>
            <FormContainer columns={1}>
              <FormControlContainer columns={2}>
                <Controller
                  name="businessDropdownStage"
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <SelectControlLabel
                      label="단계설정"
                      options={businessStageOptions}
                      value={value}
                      sx={{ width: '440px' }}
                      onChange={(value) => {
                        onChange(value);
                      }}
                    />
                  )}
                />
              </FormControlContainer>
            </FormContainer>
          </Box>
        </StyledPageContentSection>

        <StyledPageContentSection marginTop>
          <Box paddingBottom="10px">
            <Typography variant="contentTitle">체계명 입력</Typography>
          </Box>

          <BusinessSystemTable tableUseForm={tableUseForm} />
        </StyledPageContentSection>

        <LastModifyInfo
          modificationDate={data?.creationDate ? convertToFullDateTime(data?.creationDate) : 'YYYY-MM-DD HH:MM:SS'}
          creationDate={data?.modificationDate ? convertToFullDateTime(data?.modificationDate) : 'YYYY-MM-DD HH:MM:SS'}
          creator={data?.creator}
          updater={data?.updater}
        />
      </PageContentWrapper>
    </>
  );
};
export default BusinessSystemSetting;
