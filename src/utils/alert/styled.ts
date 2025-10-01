import { styled } from '@mui/material';

const StyledAlertWrapper = styled('div')(() => ({
  width: '400px',
  minHeight: '52px',
  maxHeight: '72px',
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '16px',
  fontStyle: 'normal',
  fontSize: '13px',
  lineHeight: '20px',
  letterSpacing: '-0.026px',
}));

const StyledMessage = styled('div')(() => ({
  width: '270px',
  maxHeight: '40px',
  marginLeft: '8px',
  marginRight: '16px',
  padding: '0px',
  fontWeight: '500',
  display: '-webkit-box',
  WebkitBoxOrient: 'vertical',
  WebkitLineClamp: 2,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  wordWrap: 'break-word',
}));

const StyledSubMessage = styled('a')(() => ({
  width: '87px',
  maxHeight: '40px',
  marginRight: '13px',
  padding: '0px ! important',
  textAlign: 'right',
  fontWeight: 400,
  textDecorationLine: 'underline',
  display: '-webkit-box',
  WebkitBoxOrient: 'vertical',
  WebkitLineClamp: 2,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  wordWrap: 'break-word',
}));

export { StyledAlertWrapper, StyledMessage, StyledSubMessage };
