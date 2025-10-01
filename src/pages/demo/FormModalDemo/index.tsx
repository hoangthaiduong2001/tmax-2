import { useRef, useState } from 'react';

import { Box, Button, Grid, Paper, Typography } from '@mui/material';

import PageContentWrapper from '@/components/molecules/pageContentWrapper';
import PageTitle from '@/components/molecules/pageTitle';
import Header from '@/components/organisms/header';
import SearchSystemCodeModal from '@/components/organisms/modals/EIMS30100M';
import SearchMetaDataModal from '@/components/organisms/modals/EIMS30101M';
import ImportExcelModal from '@/components/organisms/modals/EIMS30102M';
import CommonMessageInquiryModal from '@/components/organisms/modals/EIMS30103M';
import CommonHeaderMessageModal from '@/components/organisms/modals/EIMS30104M';
import MessageInquiryModal from '@/components/organisms/modals/EIMS30105M';
import PreviousMessageInquiryModal from '@/components/organisms/modals/EIMS30106M';
import TopMessageInquiryModal from '@/components/organisms/modals/EIMS30107M';
import MessageMapping from '@/components/organisms/modals/EIMS30109M';
import ApprovalManageModal from '@/components/organisms/modals/EIMS30110M';
import NotificationHistoryModal from '@/components/organisms/modals/EIMS30112M';
import SearchCommonCode from '@/components/organisms/modals/EIMS30113M';
import InterfaceInquiryModal from '@/components/organisms/modals/EIMS30114M';
import ErrorDetailModal from '@/components/organisms/modals/EIMS30115M';
import ApprovalInquiryAuthorization from '@/components/organisms/modals/EIMS30116M';
import ApprovalInquiry from '@/components/organisms/modals/EIMS30117M';
import ApprovalInquiryRejected from '@/components/organisms/modals/EIMS30118M';
import UserInfoModal from '@/components/organisms/modals/EIMS30120M';
import MessageVersionInquiryModal from '@/components/organisms/modals/EIMS30121M';
import ImpactDetailModal from '@/components/organisms/modals/EIMS30122M';
import SearchCommonCodeProps from '@/components/organisms/modals/EIMS30123M';
import FormModal from '@/components/organisms/modals/FormModal';

import { CommonCodeInfoDto, CommonCodePropertyDto } from '@/apis/generated/data-contracts';

import { PageActionsWrapper, PageContainer } from '@/styled/components';
import { TBreadcrumb } from '@/types/breadcrumb';
import { IDialogBaseRef } from '@/types/common';

const breadcrumbs: TBreadcrumb[] = [
  {
    title: 'Demo',
    path: '/demo',
  },
  {
    title: 'Form Modal',
    path: '/demo/form-modal',
  },
];

// The difference between Confirm Modal and Form Modal is the Confirm Modal can be hidden when we press outside it while the Form Modal cannot.
// Because the the Confirm Modal is mainly used to confirm something with the unchanged content (Ex: Delete, Submit...).
// And the Form Modal is mainly used to modify the content of an object (Ex: create, edit, ...) so when user accidentally clicks outside it, the content will disappear.
// This cause the user experience to become bad

const FormModalDemo = () => {
  //Initialize a ref value to control the modal by pass it down to the child modal to access the child's DOM element
  const formModalRef = useRef<IDialogBaseRef>(null);
  const EIMS30100MRef = useRef<IDialogBaseRef>(null);
  const EIMS30101MRef = useRef<IDialogBaseRef>(null);
  const EIMS30102MRef = useRef<IDialogBaseRef>(null);
  const EIMS30103MRef = useRef<IDialogBaseRef>(null);
  const EIMS30104MRef = useRef<IDialogBaseRef>(null);
  const EIMS30105MRef = useRef<IDialogBaseRef>(null);
  const EIMS30106MRef = useRef<IDialogBaseRef>(null);
  const EIMS30107MRef = useRef<IDialogBaseRef>(null);
  const EIMS30108MRef = useRef<IDialogBaseRef>(null);
  const EIMS30109MRef = useRef<IDialogBaseRef>(null);
  const EIMS30110MRef = useRef<IDialogBaseRef>(null);
  const EIMS30112MRef = useRef<IDialogBaseRef>(null);
  const EIMS30113MRef = useRef<IDialogBaseRef>(null);
  const EIMS30114MRef = useRef<IDialogBaseRef>(null);
  const EIMS30115MRef = useRef<IDialogBaseRef>(null);
  const EIMS30116MRef = useRef<IDialogBaseRef>(null);
  const EIMS30117MRef = useRef<IDialogBaseRef>(null);
  const EIMS30118MRef = useRef<IDialogBaseRef>(null);
  const EIMS30120MRef = useRef<IDialogBaseRef>(null);
  const EIMS30121MRef = useRef<IDialogBaseRef>(null);
  const EIMS30122MRef = useRef<IDialogBaseRef>(null);
  const EIMS30123MRef = useRef<IDialogBaseRef>(null);

  const [open, setOpen] = useState(false);

  const onVisibleModal = (isOpen: boolean) => setOpen(isOpen);

  return (
    <PageContainer>
      <Header>
        <PageTitle
          breadcrumbs={breadcrumbs}
          title="Form Modal Demo Page"
        />
        <PageActionsWrapper>
          <Button
            variant="outlined"
            size="large"
            onClick={() => console.log('hi')}
          >
            등록하기
          </Button>
        </PageActionsWrapper>
      </Header>
      <PageContentWrapper>
        <Paper sx={{ width: '100%', height: 'calc(100vh - 112px)', padding: '16px' }}>
          <Grid
            container
            spacing={4}
          >
            <Grid
              item
              xs={12}
            >
              <Button
                onClick={() => {
                  formModalRef?.current?.show();
                }}
              >
                Common Form Modal
              </Button>
            </Grid>
            <Grid item>
              <Button
                onClick={() => {
                  EIMS30100MRef.current?.show();
                }}
              >
                EIMS30100M
              </Button>
            </Grid>
            <Grid item>
              <Button
                onClick={() => {
                  EIMS30101MRef.current?.show();
                }}
              >
                EIMS30101M
              </Button>
            </Grid>
            <Grid item>
              <Button
                onClick={() => {
                  EIMS30102MRef.current?.show();
                }}
              >
                EIMS30102M
              </Button>
            </Grid>
            <Grid item>
              <Button
                onClick={() => {
                  EIMS30103MRef.current?.show();
                }}
              >
                EIMS30103M
              </Button>
            </Grid>
            <Grid item>
              <Button
                onClick={() => {
                  EIMS30104MRef.current?.show();
                }}
              >
                EIMS30104M
              </Button>
            </Grid>
            <Grid item>
              <Button
                onClick={() => {
                  EIMS30105MRef.current?.show();
                }}
              >
                EIMS30105M
              </Button>
            </Grid>
            <Grid item>
              <Button
                onClick={() => {
                  EIMS30106MRef.current?.show();
                }}
              >
                EIMS30106M
              </Button>
            </Grid>
            <Grid item>
              <Button
                onClick={() => {
                  EIMS30107MRef.current?.show();
                }}
              >
                EIMS30107M
              </Button>
            </Grid>
            {/* <Grid item>
              <Button
                onClick={() => {
                  EIMS30108MRef.current?.show();
                }}
              >
                EIMS30108M
              </Button>
            </Grid> */}
            <Grid item>
              <Button
                onClick={() => {
                  EIMS30109MRef.current?.show();
                }}
              >
                EIMS30109M
              </Button>
            </Grid>
            <Grid item>
              <Button
                onClick={() => {
                  EIMS30110MRef.current?.show();
                }}
              >
                EIMS30110M
              </Button>
            </Grid>
            <Grid item>
              <Button
                onClick={() => {
                  EIMS30112MRef.current?.show();
                }}
              >
                EIMS30112M
              </Button>
            </Grid>
            <Grid item>
              <Button
                onClick={() => {
                  EIMS30113MRef.current?.show();
                }}
              >
                EIMS30113M
              </Button>
            </Grid>
            <Grid item>
              <Button
                onClick={() => {
                  EIMS30114MRef.current?.show();
                }}
              >
                EIMS30114M
              </Button>
            </Grid>
            <Grid item>
              <Button
                onClick={() => {
                  EIMS30115MRef.current?.show();
                }}
              >
                EIMS30115M
              </Button>
            </Grid>
            <Grid item>
              <Button
                onClick={() => {
                  EIMS30116MRef.current?.show();
                }}
              >
                EIMS30116M
              </Button>
            </Grid>
            <Grid item>
              <Button
                onClick={() => {
                  EIMS30117MRef.current?.show();
                }}
              >
                EIMS30117M
              </Button>
            </Grid>
            <Grid item>
              <Button
                onClick={() => {
                  EIMS30118MRef.current?.show();
                }}
              >
                EIMS30118M
              </Button>
            </Grid>
            <Grid item>
              <Button
                onClick={() => {
                  EIMS30120MRef.current?.show();
                }}
              >
                EIMS30120M
              </Button>
            </Grid>
            <Grid item>
              <Button
                onClick={() => {
                  EIMS30121MRef.current?.show();
                }}
              >
                EIMS30121M
              </Button>
            </Grid>
            <Grid item>
              <Button
                onClick={() => {
                  EIMS30122MRef.current?.show();
                }}
              >
                EIMS30122M
              </Button>
            </Grid>
            <Grid item>
              <Button
                onClick={() => {
                  EIMS30123MRef.current?.show();
                }}
              >
                EIMS30123M
              </Button>
            </Grid>
          </Grid>
        </Paper>
      </PageContentWrapper>

      <FormModal
        open={open}
        toggleOpen={onVisibleModal}
        size="xs" // size of the modal, we can chose one of the following values: xs: 400px, s: 560px, m: 640px, l: 720px, xl: 800px, xxl: 960px, xxxl: 1310px
        ref={formModalRef} // assign formModalRef to ref attribute
        title="Form Modal Demo" // title of the modal
      >
        <Typography>Child Content</Typography>
        <Box
          display="flex"
          justifyContent="flex-end"
        >
          <Button
            variant="text"
            onClick={() => {
              formModalRef?.current?.hide();
            }}
          >
            close
          </Button>
        </Box>
      </FormModal>

      <SearchSystemCodeModal // API low level
        modalRef={EIMS30100MRef}
        onSubmit={(data) => {
          console.log('SearchSystemCodeModal EIMS30100M', data);
        }}
      />

      <ImpactDetailModal
        modalRef={EIMS30122MRef}
        resourceId={130}
      />

      <SearchMetaDataModal
        modalRef={EIMS30101MRef}
        handleSetSelectedRow={(data) => {
          console.log('SearchMetaDataModal EIMS30101M', data);
        }}
      />

      <ImportExcelModal
        modalRef={EIMS30102MRef}
        onSubmit={(data) => {
          console.log(data);
        }}
      />

      <CommonMessageInquiryModal
        modalRef={EIMS30103MRef}
        handleSubmit={(dataMessageInquiryModal) => {
          console.log('CommonMessageInquiryModal', dataMessageInquiryModal);
        }}
      />

      <CommonHeaderMessageModal
        modalRef={EIMS30104MRef}
        onSubmit={(data) => {
          console.log('CommonHeaderMessageModal EIMS30104M', data);
        }}
      />
      <MessageInquiryModal
        modalRef={EIMS30105MRef}
        handleSubmit={(data) => {
          console.log('MessageInquiryModal EIMS30105M', data);
        }}
        format="JSON"
        businessSystemCode="THH"
        type={'previousMessageInquiry'}
      />

      <PreviousMessageInquiryModal
        modalRef={EIMS30106MRef}
        handleSubmit={(dataMessageInquiryModal) => {
          console.log('PreviousMessageInquiryModal', dataMessageInquiryModal);
        }}
      />

      <TopMessageInquiryModal
        modalRef={EIMS30107MRef}
        handleSubmit={(dataMessageInquiryModal) => {
          console.log('TopMessageInquiryModal', dataMessageInquiryModal);
        }}
      />

      {/* Will be refactor */}
      {/* <MessageReviewModal modalRef={EIMS30108MRef} messageData={} /> */}

      <MessageMapping modalRef={EIMS30109MRef} />

      <ApprovalManageModal
        interfaceResourceId={0}
        modalRef={EIMS30110MRef}
      />

      <NotificationHistoryModal modalRef={EIMS30112MRef} />

      <SearchCommonCode
        modalRef={EIMS30113MRef}
        onSubmit={(data: CommonCodeInfoDto) => {
          console.log('SearchCommonCode', data);
        }}
      />

      <InterfaceInquiryModal
        interfaceResourceId={265}
        modalRef={EIMS30114MRef}
      />

      <ErrorDetailModal modalRef={EIMS30115MRef} />

      <ApprovalInquiryAuthorization
        modalRef={EIMS30116MRef}
        interfaceResourceId={0}
        onApprovalSuccess={() => {
          //TO DO
        }}
        onRejectSuccess={() => {
          //TO DO
        }}
      />

      <ApprovalInquiry
        modalRef={EIMS30117MRef}
        resourceId={233}
      />

      <ApprovalInquiryRejected
        modalRef={EIMS30118MRef}
        interfaceResourceId={471}
        onReAssignSuccess={() => {
          //TO DO
        }}
      />
      <UserInfoModal
        modalRef={EIMS30120MRef}
        onSubmit={(data) => {
          console.log('UserInfoModal', data);
        }}
      />

      <MessageVersionInquiryModal
        modalRef={EIMS30121MRef}
        resourceId={0}
        messageId="hello world"
      />

      <SearchCommonCodeProps
        modalRef={EIMS30123MRef}
        onSubmit={(data: CommonCodePropertyDto) => {
          console.log('SearchCommonCodeProps', data);
        }}
        code="DEPLOY_SERVER"
      />
    </PageContainer>
  );
};

export default FormModalDemo;
