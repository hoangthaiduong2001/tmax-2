import { useRef, useState } from 'react';

import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import { Box, BoxProps, Fab, Typography, Zoom } from '@mui/material';

import { PageContentWrapper as PageContentWrapperStyled } from '@/styled/components';

const PageContentWrapper = (props: BoxProps) => {
  const [showButton, setShowButton] = useState<boolean>(false);

  const pageContentWrapperRef = useRef<HTMLDivElement | null>(null);

  const onPageScroll = () => {
    setShowButton(!!pageContentWrapperRef.current?.scrollTop);
  };

  const scrollToTop = () => {
    if (pageContentWrapperRef.current) pageContentWrapperRef.current.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <PageContentWrapperStyled
      ref={pageContentWrapperRef}
      onScroll={onPageScroll}
      {...props}
    >
      {props.children}
      <Zoom in={showButton}>
        <Fab
          size="medium"
          sx={({ palette }) => ({
            position: 'fixed',
            bottom: 30,
            right: 30,
            zIndex: 999,
            backgroundColor: palette.layer?.['01'],
            width: 50,
            height: 50,
            border: '1px solid',
            borderColor: palette.border['02'],
          })}
          title="Back to top"
          onClick={scrollToTop}
        >
          <Box
            height="100%"
            display="flex"
            flexDirection="column"
            justifyContent="center"
            alignItems="center"
          >
            <ArrowUpwardIcon
              fontSize="small"
              sx={({ palette }) => ({
                color: palette.icon.secondary,
              })}
            />
            <Typography
              fontSize={11}
              color={({ palette }) => palette.text.primary}
            >
              위로
            </Typography>
          </Box>
        </Fab>
      </Zoom>
    </PageContentWrapperStyled>
  );
};

export default PageContentWrapper;
