import { useNavigate, useParams } from 'react-router-dom';

import { Box, Button, Stack, Typography } from '@mui/material';

import { StyledChip } from '@/components/atoms/chips';
import GridItem from '@/components/molecules/gridItem';
import LastModifyInfo from '@/components/molecules/lastModifyInfo';
import PageTitle from '@/components/molecules/pageTitle';
import Header from '@/components/organisms/header';

import { useGetDeploySystemByResourceId } from '@/apis/hooks/deploy.hooks';
import { EditIcon } from '@/assets/icons';
import { typeOptions } from '@/pages/system-management/EIMS95106P/const';
import { deployServerDetailBreadcrumbs } from '@/pages/system-management/EIMS95116P/const';
import { paths } from '@/routes/paths';
import { Alert } from '@/utils/alert';

import {
  FormContainer,
  FormControlContainer,
  PageActionsWrapper,
  PageContainer,
  PageContentWrapper,
} from '@/styled/components';
import { FormSection } from '@/styled/form';

const DeploySystemDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const { data: getDeploySystemByResourceId } = useGetDeploySystemByResourceId({
    resourceId: Number(id),
    onError: () => {
      Alert(`Not Found Data With Resource ID: ${id}`, 'Warning');

      navigate(paths.system.deploySystem.index, {
        replace: true,
      });
    },
  });

  const {
    deployServerCodeName,
    businessSystemCodeNames,
    creationDate,
    creator,
    inUse,
    linkSystemCodeName,
    modificationDate,
    type,
    updater,
    urls,
  } = getDeploySystemByResourceId || {};

  return (
    <PageContainer>
      <Header>
        <PageTitle
          breadcrumbs={deployServerDetailBreadcrumbs}
          title="배포 시스템 관리 상세"
        />
        <PageActionsWrapper>
          <Button
            size="large"
            color="secondary"
            startIcon={<EditIcon />}
            onClick={() => navigate(paths.system.deploySystem.edit.replace(':id', `${id || 0}`))}
          >
            편집하기
          </Button>
        </PageActionsWrapper>
      </Header>
      <PageContentWrapper padding={5}>
        <FormSection>
          <Typography variant="contentTitle">배포 서버 선택</Typography>
          <FormContainer
            columns={2}
            marginTop={5}
          >
            <FormControlContainer>
              <GridItem
                sx={{ columnSpan: 1 }}
                label="배포서버"
                content={deployServerCodeName}
              />
            </FormControlContainer>
            <FormControlContainer>
              <GridItem
                sx={{ columnSpan: 1 }}
                label="사용여부"
                content={inUse ? '사용' : '미사용'}
              />
            </FormControlContainer>
          </FormContainer>
        </FormSection>
        <FormSection>
          <FormContainer columns={1}>
            <FormControlContainer>
              <GridItem
                sx={{ columnSpan: 1 }}
                label="유형선택"
                content={typeOptions.find((item) => item.value === type)?.label}
              />
            </FormControlContainer>
            <FormControlContainer>
              <GridItem
                sx={{ columnSpan: 1 }}
                label="연계서버"
                content={linkSystemCodeName ? linkSystemCodeName : '-'}
              />
            </FormControlContainer>
            <FormControlContainer>
              <GridItem
                sx={{ columnSpan: 1 }}
                label="업무 시스템 등록"
                content={
                  businessSystemCodeNames && businessSystemCodeNames.length ? (
                    <Stack
                      alignItems="center"
                      sx={{ flexWrap: 'wrap', marginLeft: 3 }}
                    >
                      등록된 시스템 코드:
                      {businessSystemCodeNames?.map((item, index) => (
                        <StyledChip
                          key={index}
                          label={item}
                          sx={{ marginLeft: 3 }}
                        />
                      ))}
                    </Stack>
                  ) : (
                    '-'
                  )
                }
              />
            </FormControlContainer>
          </FormContainer>
        </FormSection>
        <FormSection>
          <Typography variant="contentTitle">배포 URL</Typography>
          <FormContainer
            columns={1}
            marginTop={5}
          >
            <FormControlContainer>
              <GridItem
                sx={{ columnSpan: 1 }}
                label="URL"
                content={
                  <Stack
                    alignItems="center"
                    sx={{ flexWrap: 'wrap', marginLeft: 3 }}
                  >
                    등록된 배포경로:
                    {urls?.map((item, index) => (
                      <StyledChip
                        key={index}
                        label={item}
                        sx={{ marginLeft: 3 }}
                      />
                    ))}
                  </Stack>
                }
              />
            </FormControlContainer>
          </FormContainer>
        </FormSection>
        <LastModifyInfo
          modificationDate={modificationDate}
          creationDate={creationDate}
          creator={creator}
          updater={updater}
        />
        <Box />
      </PageContentWrapper>
    </PageContainer>
  );
};
export default DeploySystemDetail;
