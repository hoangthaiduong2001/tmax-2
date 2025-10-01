import { Button } from '@mui/material';

import PageContentWrapper from '@/components/molecules/pageContentWrapper';
import PageTitle from '@/components/molecules/pageTitle';
import Header from '@/components/organisms/header';

import { pageLayoutBreadcrumbs } from '@/pages/demo/pageLayout/const';

import { PageActionsWrapper } from '@/styled/components';

const PageLayout = () => {
  return (
    <>
      {/* This is the header on every page */}
      <Header>
        <PageTitle
          breadcrumbs={pageLayoutBreadcrumbs} //These are the breadcrumb links for navigation
          title="Page Layout Demo Page" // This is the title displayed next to the back button
        />
        {/* These are the action buttons on the page */}
        <PageActionsWrapper>
          <Button
            variant="outlined"
            startIcon={<>Icon</>}
            size="large"
            onClick={() => {
              console.log('Top action button clicked');
            }}
          >
            Top action button
          </Button>
        </PageActionsWrapper>
      </Header>
      {/* Content wrapper for the page */}
      <PageContentWrapper>Page Content here</PageContentWrapper>
    </>
  );
};

export default PageLayout;
