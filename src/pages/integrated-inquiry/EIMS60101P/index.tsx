import { useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import { Button } from '@mui/material';

import PageContentWrapper from '@/components/molecules/pageContentWrapper';
import PageTitle from '@/components/molecules/pageTitle';
import Header from '@/components/organisms/header';
import BasicInfoView from '@/components/organisms/message/BasicInfoView';
import MessageVersionInquiryModal from '@/components/organisms/modals/EIMS30121M';
import ImpactDetailModal from '@/components/organisms/modals/EIMS30122M';

import { GetMessageDetailDataDto } from '@/apis/generated/data-contracts';
import { useGetMessageByResourceId } from '@/apis/hooks/message.hooks';
import { AnalyzingImpactIcon, EditIcon, HistoryCheckIcon } from '@/assets/icons';
import MessageDetailTable from '@/pages/integrated-inquiry/EIMS60101P/components/MessageDetailTable';
import { basicInfoFirstBlock, messageDetailBreadcrumb } from '@/pages/integrated-inquiry/EIMS60101P/constants';
import { paths } from '@/routes/paths';
import { Alert } from '@/utils/alert';

import { basicInfoViewType } from '@/constants/common';
import { PageActionsWrapper } from '@/styled/components';
import { IDialogBaseRef } from '@/types/common';

const MessageDetail = () => {
  const params = useParams();
  const navigate = useNavigate();

  const messageVersionInquiry = useRef<IDialogBaseRef>(null);
  const impactDetailRef = useRef<IDialogBaseRef>(null);

  const { data: messageDetail, refetch } = useGetMessageByResourceId({
    resourceId: Number(params.id),
    onError: () => {
      Alert(`Not Found Data With Resource ID: ${params.id}`, 'Warning');

      // navigate(paths.integratedInquiry.index, {
      //   replace: true,
      // });
    },
  });

  return (
    <>
      <Header>
        <PageTitle
          breadcrumbs={messageDetailBreadcrumb}
          title="메시지 상세"
        />
        <PageActionsWrapper>
          <Button
            variant="contained"
            startIcon={<AnalyzingImpactIcon />}
            size="large"
            onClick={() => {
              impactDetailRef.current?.show();
            }}
          >
            영향도 분석하기
          </Button>
          <Button
            variant="contained"
            color="secondary"
            startIcon={<HistoryCheckIcon />}
            size="large"
            onClick={() => messageVersionInquiry.current?.show()}
          >
            이력조회
          </Button>
          <Button
            variant="contained"
            color="secondary"
            startIcon={<EditIcon />}
            size="large"
            onClick={() => navigate(paths.integratedInquiry.messageEdit.replace(':id', `${params.id}`))}
          >
            편집하기
          </Button>
        </PageActionsWrapper>
      </Header>

      <PageContentWrapper>
        <BasicInfoView
          data={messageDetail || ({} as GetMessageDetailDataDto)}
          firstBlockFields={basicInfoFirstBlock}
          type={basicInfoViewType.Message}
        />

        <MessageDetailTable data={messageDetail || ({} as GetMessageDetailDataDto)} />
      </PageContentWrapper>

      <MessageVersionInquiryModal
        modalRef={messageVersionInquiry}
        resourceId={messageDetail?.resourceId || 0}
        onCloseModal={refetch}
        messageId={messageDetail?.messageId || ''}
      />
      <ImpactDetailModal
        modalRef={impactDetailRef}
        resourceId={messageDetail?.resourceId || 0}
      />
    </>
  );
};

export default MessageDetail;
