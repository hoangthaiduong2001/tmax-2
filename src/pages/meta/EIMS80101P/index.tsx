import { useNavigate, useParams } from 'react-router-dom';

import { Typography } from '@mui/material';

import GridItem from '@/components/molecules/gridItem';
import PageContentWrapper from '@/components/molecules/pageContentWrapper';
import PageTitle from '@/components/molecules/pageTitle';
import Header from '@/components/organisms/header';

import { useGetMetaByResourceId } from '@/apis/hooks/meta.hooks';
import { metaChangeHistoryFields, metaDetailBreadcrumb, metaDetailFields } from '@/pages/meta/EIMS80101P/const';
import { paths } from '@/routes/paths';
import { Alert } from '@/utils/alert';
import { convertToFullDateTime } from '@/utils/helpers/date';

import { FormContainer, FormControlContainer, StyledPageContentSection } from '@/styled/components';

const MetaStandardDataDetail = () => {
  const params = useParams();
  const navigate = useNavigate();

  const { data: metaDetail } = useGetMetaByResourceId({
    id: +(params.id || 0),
    onError: () => {
      Alert(`Not Found Data With Resource ID: ${params.id}`, 'Warning');

      navigate(paths.meta.index, {
        replace: true,
      });
    },
  });

  return (
    <>
      <Header>
        <PageTitle
          breadcrumbs={metaDetailBreadcrumb}
          title="표준항목 상세"
        />
      </Header>

      <PageContentWrapper>
        <StyledPageContentSection>
          <Typography variant="contentTitle">표준항목 상세정보</Typography>
          <FormContainer
            columns={2}
            marginTop={5}
          >
            {metaDetailFields.map((field) => (
              <FormControlContainer
                key={field.fieldName}
                span={['comments', 'domainGroup'].includes(field.fieldName) ? 2 : undefined}
              >
                <GridItem
                  label={field.label}
                  content={metaDetail?.[field.fieldName] || '-'}
                />
              </FormControlContainer>
            ))}
          </FormContainer>
        </StyledPageContentSection>

        <StyledPageContentSection marginTop>
          <Typography variant="contentTitle">표준항목 변경이력</Typography>
          <FormContainer
            columns={2}
            marginTop={5}
          >
            {metaChangeHistoryFields.map((field) => {
              let content = metaDetail?.[field.fieldName];
              if (content && ['approvalDate', 'requestDate', 'firstRequestDate'].includes(field.fieldName)) {
                content = convertToFullDateTime(content);
              }
              return (
                <FormControlContainer key={field.fieldName}>
                  <GridItem
                    label={field.label}
                    content={content || '-'}
                  />
                </FormControlContainer>
              );
            })}
          </FormContainer>
        </StyledPageContentSection>
      </PageContentWrapper>
    </>
  );
};

export default MetaStandardDataDetail;
