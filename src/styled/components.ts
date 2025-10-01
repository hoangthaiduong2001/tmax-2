import { Box, Paper, Stack, styled } from '@mui/material';

import { componentSize } from '@/constants/theme';
import { FormContainerProps, FormControlContainerProps, IStyledPageContentSection } from '@/styled/types';

const PageActionsWrapper = styled(Stack)({
  gap: 8,
});

const FormContainer = styled(Box, {
  shouldForwardProp: (props) => props !== 'hiddenBorder',
})<FormContainerProps>(({ hiddenBorder, columns = 2, gap = 0, theme }) => ({
  display: 'grid',
  gridTemplateColumns: `repeat(${columns}, 1fr)`,
  gap: gap,
  border: !hiddenBorder ? `0px solid ${theme.palette.border['01']}` : undefined,
  borderWidth: '0 1px 1px 0',
  width: '100%',
}));

const FormControlContainer = styled(Box, {
  shouldForwardProp: (props) => props !== 'hiddenBorder',
})<FormControlContainerProps>(({ theme, span = 1, hiddenBorder = false, columns = 1, gap = 0, borderAll }) => ({
  border: hiddenBorder ? undefined : `1px solid ${theme.palette.border['01']}`,
  gridColumn: `span ${span}`,
  display: 'grid',
  gridTemplateColumns: `repeat(${columns}, 1fr)`,
  gap: gap,
  borderWidth: !borderAll ? '1px 0 0 1px' : undefined,
  width: '100%',
}));

const StyledWrapper = styled(Box)<{ minHeight?: number }>(({ theme, minHeight }) => ({
  border: `1px solid ${theme.palette.border['01']}`,
  padding: '16px 20px',
  height: '100%',
  minHeight: minHeight ? `${minHeight}px` : undefined,
}));

const FilterFormActions = styled(Stack)({
  justifyContent: 'flex-end',
  gap: '8px',
  marginTop: '15px',

  '& .MuiButton-root': {
    padding: '4px 24px',
  },
});

const PageContainer = styled(Box)({
  height: '100vh',
});

const PageContentWrapper = styled(Box)(({ theme }) => ({
  height: `calc(100% - ${componentSize.header})`,
  width: '100%',
  padding: theme.spacing(5),
  overflowY: 'auto',
}));

const StyledPageContentSection = styled(Paper, {
  shouldForwardProp: (prop) =>
    prop !== 'marginTop' && prop !== 'marginBottom' && prop !== 'hasPadding' && prop !== 'hasBoxShadow',
})<IStyledPageContentSection>(
  ({ theme, marginTop = false, marginBottom = false, hasPadding = true, hasBoxShadow = true }) => ({
    marginTop: marginTop ? theme.spacing(5) : 0,
    marginBottom: marginBottom ? theme.spacing(5) : 0,
    padding: hasPadding ? theme.spacing(5) : 0,
    boxShadow: hasBoxShadow ? undefined : 'none',
  })
);

export {
  FilterFormActions,
  FormContainer,
  FormControlContainer,
  PageActionsWrapper,
  PageContainer,
  PageContentWrapper,
  StyledPageContentSection,
  StyledWrapper,
};
