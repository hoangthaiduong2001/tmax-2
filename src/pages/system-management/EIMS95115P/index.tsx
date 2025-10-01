import { useParams } from 'react-router-dom';

import { Box, Link, Paper } from '@mui/material';

import GridItem from '@/components/molecules/gridItem';
import PageContentWrapper from '@/components/molecules/pageContentWrapper';
import PageTitle from '@/components/molecules/pageTitle';
import Header from '@/components/organisms/header';

import { useDownloadFile } from '@/apis/hooks/file.hooks';
import { useGetResourceTemplate } from '@/apis/hooks/resourceTemplate.hook';
import { BoldTypography } from '@/pages/integrated-inquiry/EIMS60100P/styled';
import { templateDetailBreadcrumb } from '@/pages/system-management/EIMS95115P/const';
import { Alert } from '@/utils/alert';
import { convertToFullDateTime } from '@/utils/helpers/date';
import { handleDownloadFile } from '@/utils/helpers/file';

import { FormContainer, FormControlContainer, PageContainer } from '@/styled/components';

const DetailTemplate = () => {
  const params = useParams();

  const { data } = useGetResourceTemplate({
    resourceId: Number(params.id),
    onError: (error) => {
      Alert(error.message || 'Something went wrong', 'Severe');
    },
  });

  const { mutate: downloadFileMutate } = useDownloadFile();

  const onClickDownloadFile = () => {
    if (data?.file?.resourceId) {
      downloadFileMutate(data.file.resourceId, {
        onSuccess: (file: Blob) => {
          handleDownloadFile(file, `${data.file?.name}.xlsx`, 'application/vnd.ms-excel');
        },
      });
    }
  };

  return (
    <PageContainer>
      <Header>
        <PageTitle
          breadcrumbs={templateDetailBreadcrumb}
          title="양식 상세"
        />
      </Header>

      <PageContentWrapper
        display="flex"
        flexDirection="column"
        gap={5}
      >
        <Paper sx={{ padding: 5 }}>
          <Box marginBottom={5}>
            <BoldTypography>등록 정보</BoldTypography>
          </Box>

          <FormContainer>
            <FormControlContainer>
              <GridItem
                label="양식명"
                content={data?.name || '-'}
              />
            </FormControlContainer>
            <FormControlContainer>
              <GridItem
                label="실제 파일명"
                content={
                  <Link
                    alignSelf="center"
                    paddingX={3}
                    onClick={onClickDownloadFile}
                    color="secondary"
                  >
                    {data?.file?.name}.xls
                  </Link>
                }
              />
            </FormControlContainer>
            <FormControlContainer span={2}>
              <GridItem
                label="양식설명"
                content={data?.description}
              />
            </FormControlContainer>
          </FormContainer>
        </Paper>

        <Paper sx={{ padding: 5 }}>
          <Box marginBottom={5}>
            <BoldTypography>최종 수정 정보</BoldTypography>
          </Box>

          <FormContainer>
            <FormControlContainer>
              <GridItem
                label="수정일시"
                content={data?.modificationDate ? convertToFullDateTime(data?.modificationDate) : '-'}
              />
            </FormControlContainer>
            <FormControlContainer>
              <GridItem
                label="담당자"
                content={data?.updater?.id ? `${data?.updater?.id}(${data?.updater?.name})` : '-'}
              />
            </FormControlContainer>
            <FormControlContainer>
              <GridItem
                label="등록일시"
                content={data?.creationDate ? convertToFullDateTime(data?.creationDate) : '-'}
              />
            </FormControlContainer>
            <FormControlContainer>
              <GridItem
                label="담당자"
                content={data?.creator?.id ? `${data?.creator?.id}(${data?.creator?.name})` : '-'}
              />
            </FormControlContainer>
          </FormContainer>
        </Paper>
      </PageContentWrapper>
    </PageContainer>
  );
};

export default DetailTemplate;
