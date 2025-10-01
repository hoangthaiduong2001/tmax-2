import { IconButton, Link, styled } from '@mui/material';

export const UploadFileInputStyled = styled('input')(() => ({
  display: 'none',
}));

export const StyledLinkFile = styled(Link)<{ isInvalid?: boolean }>(({ isInvalid = false, theme: { palette } }) => ({
  height: '28px',
  width: '100%',
  border: '1px solid',
  borderRadius: '4px',
  padding: '4px 26px 4px 8px',
  lineHeight: '20px',
  display: '-webkit-box',
  WebkitBoxOrient: 'vertical',
  WebkitLineClamp: 1,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  position: 'relative',
  borderColor: isInvalid ? palette.red[500] : palette.border['02'],
}));

export const StyledRemoveIcon = styled(IconButton)(() => ({
  position: 'absolute',
  right: 8,
  top: 0,
  zIndex: 100,
  width: '14px',
  height: '28px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',

  '&:hover': {
    background: 'none',
  },
}));

export const StyledUploadWrapper = styled('div')({
  width: '100%',
});
