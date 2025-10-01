import { Box, styled, SxProps, Typography } from '@mui/material';

const LabelWrapper = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.neutralLight[50],
  borderRight: `1px solid ${theme.palette.border['01']}`,
  padding: '5px 8px',
  color: theme.palette.neutralLight[800],
  minWidth: '174px',
  flexShrink: 0,
  display: 'flex',
  alignItems: 'center',
}));

type LabelProps = {
  label: string | JSX.Element;
  required?: boolean;
  sx?: SxProps;
  helperIcon?: React.ReactNode;
};

const LabelField = ({ label, required = false, sx, helperIcon }: LabelProps) => {
  return (
    <LabelWrapper sx={sx}>
      {label} {helperIcon && <> &nbsp; {helperIcon}</>}
      {required && (
        <Typography
          variant="body1"
          color="primary"
          fontWeight={(theme) => theme.typography.fontWeightBold}
        >
          &nbsp;*
        </Typography>
      )}
    </LabelWrapper>
  );
};

export default LabelField;
