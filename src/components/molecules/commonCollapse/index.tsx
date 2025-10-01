import { useState } from 'react';

import { InfoOutlined } from '@mui/icons-material';
import KeyboardArrowRightIcon from '@mui/icons-material/ArrowForwardIos';
import { AccordionDetails, Box, Button, Tooltip, Typography } from '@mui/material';

import { StyledAccordion, TitleWrapper } from '@/components/molecules/commonCollapse/styled';
import { CollapsibleItemProps } from '@/components/molecules/commonCollapse/types';

const CommonCollapse = ({
  children,
  required,
  helperMessage,
  title,
  subTile,
  endButton,
  subTitleSlot,
  defaultExpanded = false,
}: CollapsibleItemProps) => {
  const [expanded, setExpanded] = useState<boolean>(defaultExpanded);

  return (
    <Box position="relative">
      <StyledAccordion
        expanded={expanded}
        onChange={() => {
          setExpanded(!expanded);
        }}
        TransitionProps={{ unmountOnExit: true }}
      >
        <TitleWrapper
          isCollapsed={expanded}
          expandIcon={
            <Box
              height={18}
              width={18}
              display="flex"
              alignItems="center"
              justifyContent="center"
            >
              <KeyboardArrowRightIcon
                sx={(theme) => ({
                  fontSize: 10,
                  color: theme.palette.text.primary,
                })}
              />
            </Box>
          }
        >
          <Typography
            variant="contentTitle"
            alignSelf="center"
          >
            {title}
          </Typography>
          {required && (
            <Typography
              variant="body1"
              color="primary"
              fontWeight={(theme) => theme.typography.fontWeightBold}
            >
              &nbsp;*
            </Typography>
          )}
          {!!helperMessage && (
            <Tooltip title={helperMessage}>
              <InfoOutlined
                fontSize="small"
                sx={{ alignSelf: 'center' }}
              />
            </Tooltip>
          )}
          {subTile && (
            <Typography
              variant="contestLabel"
              alignSelf="center"
              color={subTitleSlot?.color || 'secondary'}
              marginLeft={4}
            >
              {subTile}
            </Typography>
          )}
        </TitleWrapper>

        <AccordionDetails>{children}</AccordionDetails>
      </StyledAccordion>
      {endButton && (
        <Button
          sx={{ position: 'absolute', top: 0, right: 0 }}
          {...endButton.props}
        >
          {endButton.title}
        </Button>
      )}
    </Box>
  );
};

export default CommonCollapse;
