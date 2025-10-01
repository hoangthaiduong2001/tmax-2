import { Box, styled } from '@mui/material';

const StyledContainer = styled(Box)({
  display: 'flex',
  gap: '30px',
  marginBottom: '16px',
});

const StyledLeftViewContainer = styled('div')(({ theme }) => ({
  border: `1px solid ${theme.palette.border?.['01']}`,
  width: '40%',
  display: 'flex',
  flexDirection: 'column',
  minHeight: '315px',
}));

const StyledHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  borderBottom: `1px solid ${theme.palette.border?.['01']}`,
}));

const StyledLeftHeader = styled('div')(({ theme }) => ({
  width: '35%',
  padding: '5px 8px',
  height: '40px',
  display: 'flex',
  alignItems: 'center',
  borderRight: `1px solid ${theme.palette.border?.['01']}`,
  backgroundColor: `${theme.palette.neutralLight[50]}`,
}));

const StyledRightHeader = styled('div')({
  padding: '5px 8px',
  alignItems: 'center',
  display: 'flex',
  flex: 1,
});

const StyledBody = styled('div')({
  padding: '16px',
  height: '100%',
  overflow: 'auto',
});

const StyledItemContainer = styled('div')(({ theme }) => ({
  width: '100%',
  marginBottom: '10px',
  borderBottom: `1px solid ${theme.palette.border?.divider}`,
}));

const StyledItemTop = styled('div')({
  display: 'flex',
  justifyContent: 'space-between',
  width: '100%',
  alignItems: 'center',
});

const StyledApprovalView = styled('div')({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
});

const StyledSpan = styled('span')<{ color?: string; marginBottom?: number }>(({ theme, color, marginBottom = 0 }) => ({
  marginBottom: marginBottom + 'px',
  ...theme.typography.base,
  color: color || theme.palette.neutralLight[800],
  wordBreak: 'break-all',
}));

const StyledTitleSpan = styled('span')<{ color?: string; marginBottom?: number | string }>(
  ({ theme, color, marginBottom = theme.spacing(3) }) => ({
    marginBottom: marginBottom,
    ...theme.typography.listTitle,
    color: color || theme.palette.neutralLight[500],
  })
);

const StyledHeaderTitle = styled('span')<{ color?: string }>(({ theme }) => ({
  paddingBottom: theme.spacing(6),
  ...theme.typography.contentSubTitle,
  color: 'black',
}));

const StyledChip = styled('div')<{ backgroundColor?: string }>(({ theme, backgroundColor }) => ({
  padding: '2px 12px',
  borderRadius: '16px',
  marginLeft: '10px',
  backgroundColor: backgroundColor || theme.palette.neutralLight[50],
}));

const StyledRightContainer = styled('div')<{ justifyContent?: string }>(({ justifyContent = 'space-between' }) => ({
  display: 'flex',
  flex: 1,
  flexDirection: 'column',
  justifyContent,
}));

const StyledContentContainer = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  marginBottom: theme.spacing(4),
}));

const StyledFileName = styled('div')(({ theme }) => ({
  ...theme.typography.base,
  color: theme.palette.neutralLight[800],
  wordBreak: 'break-all',
  width: '80%',
  display: '-webkit-box',
  WebkitBoxOrient: 'vertical',
  WebkitLineClamp: 1,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  marginBottom: theme.spacing[3],
}));

export {
  StyledApprovalView,
  StyledBody,
  StyledChip,
  StyledContainer,
  StyledContentContainer,
  StyledFileName,
  StyledHeader,
  StyledHeaderTitle,
  StyledItemContainer,
  StyledItemTop,
  StyledLeftHeader,
  StyledLeftViewContainer,
  StyledRightContainer,
  StyledRightHeader,
  StyledSpan,
  StyledTitleSpan,
};
