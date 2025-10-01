import { useLocation, useNavigate } from 'react-router-dom';

import { Box, IconButton, Stack, Typography } from '@mui/material';

import Breadcrumb from '@/components/atoms/breadcrumb';
import { PageTitleType } from '@/components/molecules/pageTitle/type';

import { PreviousIcon } from '@/assets/icons';

const PageTitle = ({ breadcrumbs, title, isShowBackIcon = true }: PageTitleType) => {
  const navigate = useNavigate();
  const { state } = useLocation();

  const navigateToPreviousPage = () => {
    if (state?.from) {
      navigate(state.from, { state: state });
    } else {
      navigate(-1);
    }
  };

  return (
    <Box>
      <Breadcrumb breadcrumbs={breadcrumbs} />
      <Stack
        spacing={3}
        marginTop={2}
      >
        {isShowBackIcon && (
          <IconButton onClick={navigateToPreviousPage}>
            <PreviousIcon />
          </IconButton>
        )}
        <Typography
          variant="header"
          paddingTop={1}
          sx={{ paddingX: isShowBackIcon ? 0 : 2 }}
        >
          {title}
        </Typography>
      </Stack>
    </Box>
  );
};

export default PageTitle;
