import { useRef } from 'react';

import { Button, Typography } from '@mui/material';

import PageTitle from '@/components/molecules/pageTitle';
import Header from '@/components/organisms/header';
import ConfirmModal from '@/components/organisms/modals/ConfirmModal';

import { PageActionsWrapper, PageContainer } from '@/styled/components';
import { TBreadcrumb } from '@/types/breadcrumb';
import { IDialogBaseRef } from '@/types/common';

const breadcrumbs: TBreadcrumb[] = [
  {
    title: 'Demo',
    path: '/demo',
  },
  {
    title: 'Confirm Modal',
    path: '/demo/confirm-modal',
  },
];

const ChildContent = () => {
  //This is mainly create the content inside the modal
  return <Typography>Child Content</Typography>;
};

// The difference between Confirm Modal and Form Modal is the Confirm Modal can be hidden when we press outside it while the Form Modal cannot.
// Because the the Confirm Modal is mainly used to confirm something with the unchanged content (Ex: Delete, Submit...).
// And the Form Modal is mainly used to modify the content of an object (Ex: create, edit, ...) so when user accidentally clicks outside it, the content will disappear.
// This cause the user experience to become bad

const ConfirmModalDemo = () => {
  //Initialize a ref value to control the modal by pass it down to the child modal to access the child's DOM element
  const confirmModalRef = useRef<IDialogBaseRef>(null);

  const handleOpenModal = () => {
    // using confirmModalRef to control the visibility of the modal and passing a callback function to the show method to handle
    // something when we click on the rightmost button of the modal
    // Ex: Submit, Delete...
    confirmModalRef?.current?.show(() => console.log('do something'));
  };

  return (
    <PageContainer>
      <Header>
        <PageTitle
          breadcrumbs={breadcrumbs}
          title="Confirm Modal Demo Page"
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
      {/*--- MODAL ---*/}
      {/* use button to open the modal */}
      <Button
        onClick={handleOpenModal}
        sx={{ marginLeft: '45%', marginTop: '20%' }}
      >
        Show Confirm Modal
      </Button>

      <ConfirmModal
        size="xs" // size of the modal, we can chose one of the following values: xs: 400px, s: 560px, m: 640px, l: 720px, xl: 800px, xxl: 960px, xxxl: 1310px
        ref={confirmModalRef} // assign confirmModalRef to ref attribute
        title="Confirm Modal Demo" // title of the modal
      >
        <ChildContent />
      </ConfirmModal>
      {/*--- MODAL ---*/}
    </PageContainer>
  );
};

export default ConfirmModalDemo;
