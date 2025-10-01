import KeyboardArrowRightIcon from '@mui/icons-material/ArrowForwardIos';
import { Accordion, AccordionDetails, AccordionSummary, Box, Button, Typography } from '@mui/material';

interface ExpandWrapperProps {
  title: string;
  children?: JSX.Element;
  subTitle?: string;
  buttonTitle?: string;
  primarySubTitle?: boolean;
  isDisableButton?: boolean;
  primaryButton?: boolean;
  handleClickButton?: () => void;
  required?: boolean;
  isViewDetail?: boolean;
  [key: string]: string | boolean | number | (() => void) | undefined | JSX.Element;
}

const ExpandWrapper = ({
  children,
  title,
  required,
  subTitle,
  primarySubTitle,
  buttonTitle,
  primaryButton,
  isDisableButton,
  handleClickButton,
  isViewDetail,
}: ExpandWrapperProps) => {
  required = !isViewDetail && required;
  buttonTitle = isViewDetail ? '' : buttonTitle;

  return (
    <Box
      sx={{
        marginTop: `${children ? 0 : '14px'}`,
        position: 'relative',
        overflow: 'hidden auto',
        padding: 0,
        minHeight: 'unset',
        '.MuiAccordion-root': {
          padding: 0,
          margin: 0,
          '.MuiAccordionSummary-root': {
            display: 'flex',
            flexDirection: 'row-reverse',
            gap: '10px',
            padding: 0,
            minHeight: '28px',
            '.MuiAccordionSummary-expandIconWrapper': {
              height: '10px',
              marginBottom: '4px',
              svg: {
                fontSize: '10px',
              },
            },
            '.MuiAccordionSummary-expandIconWrapper.Mui-expanded': {
              transform: `${children ? 'rotate(-90deg)' : 'rotate(0deg)'}`,
            },
            '.MuiAccordionSummary-content': {
              margin: 0,
            },
          },
        },
      }}
    >
      <Accordion>
        <AccordionSummary expandIcon={<KeyboardArrowRightIcon />}>
          <Typography
            variant="sectionTitle"
            marginRight="10px"
          >
            {title}
            {required && (
              <Typography
                variant="body1"
                color="primary"
                fontWeight={(theme) => theme.typography.fontWeightBold}
              >
                &nbsp;*
              </Typography>
            )}
          </Typography>

          {subTitle && (
            <Typography
              fontSize="13px !important"
              fontWeight={primarySubTitle ? '500 !important' : '400 !important'}
              color={primarySubTitle ? (theme) => theme.palette.blue[500] : (theme) => theme.palette.neutralLight[400]}
            >
              {subTitle}
            </Typography>
          )}
        </AccordionSummary>
        {children && <AccordionDetails sx={{ marginTop: '14px', padding: 0 }}>{children}</AccordionDetails>}
      </Accordion>
      {buttonTitle && (
        <Button
          sx={{
            position: 'absolute',
            right: 0,
            top: 0,
            height: '28px',
          }}
          color={primaryButton ? 'primary' : 'secondary'}
          variant="outlined"
          disabled={isDisableButton}
          onClick={handleClickButton}
        >
          {buttonTitle}
        </Button>
      )}
    </Box>
  );
};

export default ExpandWrapper;
