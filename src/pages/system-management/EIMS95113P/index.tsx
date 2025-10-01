import { useNavigate, useParams } from 'react-router-dom';

import { Button } from '@mui/material';

import LastModifyInfo from '@/components/molecules/lastModifyInfo';
import PageTitle from '@/components/molecules/pageTitle';
import Header from '@/components/organisms/header';

import { useGetExtensionPropertyByResourceId } from '@/apis/hooks/extensionProperty.hooks';
import { EditIcon } from '@/assets/icons';
import BasicInfoProperty from '@/pages/system-management/EIMS95113P/components/BasicInfoDetail';
import ExInfoTableDetail from '@/pages/system-management/EIMS95113P/components/ExInfoTableDetail';
import { exInfoDetailBreadcrumb } from '@/pages/system-management/EIMS95113P/const';
import { paths } from '@/routes/paths';
import { Alert } from '@/utils/alert';

import { PageActionsWrapper, PageContentWrapper } from '@/styled/components';

const ExInfoDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const { data: detailData } = useGetExtensionPropertyByResourceId({
    resourceId: Number(id),
    onError: () => {
      Alert(`Not Found Data With Resource ID: ${id}`, 'Warning');

      navigate(paths.system.extendedInformation.index, {
        replace: true,
      });
    },
  });

  return (
    <>
      <Header>
        <PageTitle
          breadcrumbs={exInfoDetailBreadcrumb}
          title="확장정보 상세"
        />
        <PageActionsWrapper>
          <Button
            size="large"
            color="secondary"
            startIcon={<EditIcon />}
            onClick={() => navigate(paths.system.extendedInformation.edit.replace(':id', `${id}`))}
          >
            편집하기
          </Button>
        </PageActionsWrapper>
      </Header>

      <PageContentWrapper>
        <BasicInfoProperty data={detailData} />

        <ExInfoTableDetail tableData={detailData?.fields} />

        <LastModifyInfo
          modificationDate={detailData?.modificationDate}
          creationDate={detailData?.creationDate}
          creator={detailData?.creator}
          updater={detailData?.updater}
        />
      </PageContentWrapper>
    </>
  );
};

export default ExInfoDetail;
