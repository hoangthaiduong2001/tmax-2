import { useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import { Button } from '@mui/material';

import LastModifyInfo from '@/components/molecules/lastModifyInfo';
import PageContentWrapper from '@/components/molecules/pageContentWrapper';
import PageTitle from '@/components/molecules/pageTitle';
import DetailResponseModule from '@/components/organisms/detailResponseModule';
import Header from '@/components/organisms/header';
import MessageDetailView from '@/components/organisms/message/MessageDetailView';
import ConfirmModal from '@/components/organisms/modals/ConfirmModal';

import { useGetMessageByResourceId, useGetValidateMessageByResourceId } from '@/apis/hooks/message.hooks';
import { EditIcon } from '@/assets/icons';
import BasicInfoCommonHeaderMessage from '@/pages/foundation-data-manage/EIMS85106P/components/BasicInfoHeaderMessage';
import { commonHeaderMessageDetailBreadcrumbs } from '@/pages/foundation-data-manage/EIMS85106P/constants';
import { paths } from '@/routes/paths';
import { Alert } from '@/utils/alert';
import useDebounceTotalLength from '@/utils/hooks/useDebounceTotalLength';

import { booleanStringOptions } from '@/constants/common';
import { PageActionsWrapper, StyledPageContentSection } from '@/styled/components';
import { IDialogBaseRef } from '@/types/common';

const CommonHeaderMessageDetail = () => {
  const navigate = useNavigate();
  const params = useParams();

  const resourceId = params.id;

  const confirmModalRef = useRef<IDialogBaseRef>(null);

  const { data: detailCommonHeaderMessageData } = useGetMessageByResourceId({
    resourceId: Number(resourceId),
    onError: () => {
      Alert(`Not Found Data With Resource ID: ${resourceId}`, 'Warning');

      navigate(paths.basicInformation.commonHeaderMessage.index, {
        replace: true,
      });
    },
  });

  const { data: validationData } = useGetValidateMessageByResourceId({
    resourceId,
    onError: (res) => {
      Alert(res.message || 'Something went wrong', 'Severe');
    },
  });

  const {
    messageFields = [],
    creationDate,
    creator,
    modificationDate,
    updater,
    interfaceType = '',
    externalAgencyCode = '',
    inUse,
    name = '',
    messageId = '',
    externalAgencyCodeName = '',
    comments = '',
  } = detailCommonHeaderMessageData || {};

  const totalLength = useDebounceTotalLength(messageFields);

  const handleEdit = () => {
    navigate(paths.basicInformation.commonHeaderMessage.edit.replace(':id', (resourceId || '').toString()));
  };

  useEffect(() => {
    if (resourceId === undefined) {
      Alert('Not Found Resource ID', 'Warning');
      navigate(paths.basicInformation.commonHeaderMessage.index, {
        replace: true,
      });
    }
  }, []);

  return (
    <>
      <Header>
        <PageTitle
          breadcrumbs={commonHeaderMessageDetailBreadcrumbs}
          title="공통헤더 메시지 상세"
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
        <BasicInfoCommonHeaderMessage
          data={{
            comments,
            externalAgencyCode,
            interfaceType,
            inUse: inUse ? booleanStringOptions[0].label : booleanStringOptions[1].label,
            length: totalLength,
            messageId,
            name,
            externalAgencyCodeName,
          }}
        >
          <DetailResponseModule errorData={validationData} />
        </BasicInfoCommonHeaderMessage>

        <StyledPageContentSection marginTop>
          <MessageDetailView
            rows={messageFields || []}
            tableName="common-header-message-detail-table"
          />
        </StyledPageContentSection>

        <LastModifyInfo
          creationDate={creationDate}
          creator={creator}
          modificationDate={modificationDate}
          updater={updater}
        />
      </PageContentWrapper>

      <ConfirmModal
        size="xs"
        ref={confirmModalRef}
        title="확인하다"
      >
        삭제하시겠습니까?
      </ConfirmModal>
    </>
  );
};

export default CommonHeaderMessageDetail;
