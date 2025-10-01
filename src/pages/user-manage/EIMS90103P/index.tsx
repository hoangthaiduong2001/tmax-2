import { useNavigate, useParams } from 'react-router-dom';

import { Button } from '@mui/material';

import LastModifyInfo from '@/components/molecules/lastModifyInfo';
import PageTitle from '@/components/molecules/pageTitle';
import Header from '@/components/organisms/header';

import { useGetUserByResourceId } from '@/apis/hooks/user.hooks';
import { EditIcon } from '@/assets/icons';
import ViewDetail from '@/pages/user-manage/EIMS90103P/components/ViewDetail';
import { userDetailBreadCrumbs } from '@/pages/user-manage/EIMS90103P/constants';
import { paths } from '@/routes/paths';
import { Alert } from '@/utils/alert';

import { PageActionsWrapper, PageContentWrapper } from '@/styled/components';

const UserDetailPage = () => {
  const params = useParams();
  const id = params.id;
  const navigate = useNavigate();

  const { data: userInfo } = useGetUserByResourceId({
    resourceId: Number(id),
    onError: (err) => {
      Alert(err.message || 'Something went wrong', 'Critical');
      navigate(paths.user.index);
    },
  });

  return (
    <>
      <Header>
        <PageTitle
          breadcrumbs={userDetailBreadCrumbs}
          title="사용자 상세"
        />
        <PageActionsWrapper>
          <Button
            size="large"
            color="secondary"
            startIcon={<EditIcon />}
            onClick={() => navigate(paths.user.edit.replace(':id', `${id || 0}`))}
          >
            편집하기
          </Button>
        </PageActionsWrapper>
      </Header>

      <PageContentWrapper>
        <ViewDetail userInfo={userInfo} />

        <LastModifyInfo
          modificationDate={userInfo?.modificationDate}
          creationDate={userInfo?.creationDate}
          creator={userInfo?.creator}
          updater={userInfo?.updater}
        />
      </PageContentWrapper>
    </>
  );
};

export default UserDetailPage;
