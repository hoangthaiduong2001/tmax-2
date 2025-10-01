import { useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import { Button, Paper, Typography } from '@mui/material';

import GridItem from '@/components/molecules/gridItem';
import LastModifyInfo from '@/components/molecules/lastModifyInfo';
import PageTitle from '@/components/molecules/pageTitle';
import Header from '@/components/organisms/header';
import ConfirmModal from '@/components/organisms/modals/ConfirmModal';

import { CommonCodePropertyDto } from '@/apis/generated/data-contracts';
import { useGetCommonCodeByResourceId } from '@/apis/hooks/commonCode.hooks';
import { EditIcon } from '@/assets/icons';
import TableCommonCodeDetail from '@/pages/foundation-data-manage/EIMS95112P/components/TableCommonCodeDetail';
import { detailCommonCodeBreadcrumbs } from '@/pages/foundation-data-manage/EIMS95112P/const';
import { paths } from '@/routes/paths';
import { Alert } from '@/utils/alert';
import { convertToFullDateTime } from '@/utils/helpers/date';

import {
  FormContainer,
  FormControlContainer,
  PageActionsWrapper,
  PageContainer,
  PageContentWrapper,
} from '@/styled/components';
import { FormSection } from '@/styled/form';
import { IDialogBaseRef } from '@/types/common';

const CommonCodeDetailPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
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

  const { code, name, comments, inUse, creationDate, modificationDate, creator, updater, properties } =
    getCommonCodeByResourceId || {};

  const handleEdit = () => {
    if (id) {
      navigate(paths.basicInformation.commonCode.edit.replace(':id', `${id}`));
    }
  };

  return (
    <PageContainer>
      <Header>
        <PageTitle
          breadcrumbs={detailCommonCodeBreadcrumbs}
          title="공통코드 상세"
        />
        <PageActionsWrapper>
          <Button
            size="large"
            color="secondary"
            startIcon={<EditIcon />}
            onClick={handleEdit}
          >
            편집하기
          </Button>
        </PageActionsWrapper>
      </Header>
      <PageContentWrapper>
        <Paper sx={{ padding: (theme) => theme.spacing(5) }}>
          <Typography variant="contentTitle">기본 정보</Typography>
          <FormContainer
            columns={2}
            marginTop={5}
          >
            <FormControlContainer span={1}>
              <GridItem
                sx={{ columnSpan: 1 }}
                label="공통코드 ID"
                content={code}
              />
            </FormControlContainer>
            <FormControlContainer span={1}>
              <GridItem
                sx={{ columnSpan: 1 }}
                label="공통코드명"
                content={name}
              />
            </FormControlContainer>
            <FormControlContainer span={1}>
              <GridItem
                sx={{ columnSpan: 1 }}
                label="설명"
                content={comments}
              />
            </FormControlContainer>
            <FormControlContainer span={1}>
              <GridItem
                sx={{ columnSpan: 1 }}
                label="사용여부"
                content={inUse ? '사용' : '미사용'}
              />
            </FormControlContainer>
          </FormContainer>
        </Paper>
        <FormSection>
          <Typography variant="contentTitle">코드 상세 정보</Typography>
          <TableCommonCodeDetail tableData={properties as CommonCodePropertyDto[]} />
        </FormSection>
        <LastModifyInfo
          modificationDate={modificationDate && convertToFullDateTime(modificationDate)}
          creationDate={creationDate && convertToFullDateTime(creationDate)}
          creator={creator}
          updater={updater}
        />
      </PageContentWrapper>
      <ConfirmModal
        size="xs"
        ref={confirmModalRef}
        title="확인하다"
        submitLabel="삭제"
      >
        삭제하시겠습니까?
      </ConfirmModal>
    </PageContainer>
  );
};

export default CommonCodeDetailPage;
