import { Accordion, AccordionSummary, styled } from '@mui/material';

export const TitleWrapper = styled(AccordionSummary, { shouldForwardProp: (propName) => propName !== 'isCollapsed' })<{
  isCollapsed?: boolean;
}>(({ isCollapsed }) => ({
  display: 'flex',
  flexDirection: 'row-reverse',
  alignItems: 'center',
  minHeight: 0,

  '&>div:first-of-type': {
    margin: isCollapsed ? '2px 0px' : '4px 0px',
    gap: 4,
  },
  '&.Mui-expanded': {
    minHeight: 0,
  },
  '& .MuiAccordionSummary-expandIconWrapper.Mui-expanded': {
    transform: 'rotate(-90deg)',
  },

  marginBottom: isCollapsed ? '12px' : 0,
}));

export const StyledAccordion = styled(Accordion)(() => ({
  boxShadow: 'none',
  backgroundColor: 'transparent',
  alignItems: 'center',
  '&:before': {
    display: 'none',
  },
  '&.Mui-expanded': {
    margin: 0,
  },
}));
