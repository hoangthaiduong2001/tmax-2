import { useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import HistoryToggleOffIcon from '@mui/icons-material/HistoryToggleOff';
import { Button } from '@mui/material';

import LastModifyInfo from '@/components/molecules/lastModifyInfo';
import PageTitle from '@/components/molecules/pageTitle';
import Header from '@/components/organisms/header';
import BasicInfoView from '@/components/organisms/message/BasicInfoView';
import MessageDetailView from '@/components/organisms/message/MessageDetailView';
import MessageVersionInquiryModal from '@/components/organisms/modals/EIMS30121M';

import { GetMessageDetailDataDto } from '@/apis/generated/data-contracts';
import { useGetMessageByResourceId } from '@/apis/hooks/message.hooks';
import { EditIcon } from '@/assets/icons';
import { detailCommonMessageBreadcrumb } from '@/pages/common-message/const';
import { messageDetailFields } from '@/pages/common-message/EIMS70102P/const';
import { paths } from '@/routes/paths';
import { Alert } from '@/utils/alert';

import { basicInfoViewType } from '@/constants/common';
import { PageActionsWrapper, PageContentWrapper, StyledPageContentSection } from '@/styled/components';
import { IDialogBaseRef } from '@/types/common';

const CommonMessageDetail = () => {
  const params = useParams();
  const navigate = useNavigate();

  const messageVersionInquiry = useRef<IDialogBaseRef>(null);

  const { data: messageDetail, refetch } = useGetMessageByResourceId({
    resourceId: Number(params.id),
    onError: () => {
      Alert(`Not Found Data With Resource ID: ${params.id}`, 'Warning');

      navigate(paths.commonMessage.index, {
        replace: true,
      });
    },
  });

  const handleEdit = () => {
    navigate(paths.commonMessage.edit.replace(':id', `${params.id}`));
  };

  return (
    <>
      <Header>
        <PageTitle
          breadcrumbs={detailCommonMessageBreadcrumb}
          title="공통메시지 상세"
        />
        <PageActionsWrapper>
          <Button
            size="large"
            color="secondary"
            startIcon={<HistoryToggleOffIcon />}
            onClick={() => messageVersionInquiry.current?.show()}
          >
            이력조회
          </Button>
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
        <BasicInfoView
          data={messageDetail || ({} as GetMessageDetailDataDto)}
          firstBlockFields={messageDetailFields}
          type={basicInfoViewType.CommonMessage}
        />

        {/* Table form */}
        <StyledPageContentSection marginTop>
          <MessageDetailView
            rows={messageDetail?.messageFields || []}
            tableName="common-message-detail-table"
          />
        </StyledPageContentSection>

        {/* Next form */}
        <LastModifyInfo
          modificationDate={messageDetail?.modificationDate}
          creationDate={messageDetail?.creationDate}
          creator={messageDetail?.creator}
          updater={messageDetail?.updater}
        />
      </PageContentWrapper>

      <MessageVersionInquiryModal
        modalRef={messageVersionInquiry}
        resourceId={messageDetail?.resourceId || 0}
        onCloseModal={refetch}
        messageId={messageDetail?.messageId || ''}
      />
    </>
  );
};

export default CommonMessageDetail;
