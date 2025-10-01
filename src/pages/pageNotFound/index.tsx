import { useNavigate } from 'react-router-dom';

import { Box, Button, Stack } from '@mui/material';

import { NotFoundTitle, PageNotFoundComponent } from '@/pages/pageNotFound/styled';
import { paths } from '@/routes/paths';

const PageNotFound = () => {
  const navigate = useNavigate();

  const navigateToHomePage = () => {
    navigate(paths.index);
  };

  return (
    <PageNotFoundComponent>
      <Box />
      <Stack
        direction="column"
        spacing={2}
      >
        <NotFoundTitle>404</NotFoundTitle>
        <Button
          variant="outlined"
          color="secondary"
          onClick={navigateToHomePage}
        >
          Go to back
        </Button>
      </Stack>
      <Stack justifyContent="center">Copyrightⓒ 2023. TmaxSoft, All Rights Reserved.</Stack>
    </PageNotFoundComponent>
  );
};

export default PageNotFound;
