import { forwardRef, Ref, useImperativeHandle } from 'react';

import CloseIcon from '@mui/icons-material/Close';
import { Box, Dialog, IconButton, Typography } from '@mui/material';
import { alpha } from '@mui/system';

import { modalWidthBaseSize } from '@/components/organisms/modals/constants';
import { DialogContentStyled, DialogTitleStyled } from '@/components/organisms/modals/styled';
import { IFormModalProps, TCloseReason } from '@/components/organisms/modals/type';

import theme from '@/theme';
import { IDialogBaseRef } from '@/types/common';

const FormModal = forwardRef(
  (
    {
      title,
      children,
      size = 's',
      disableBackdropClick = true,
      open = true,
      toggleOpen,
      fullHeight,
      onClose,
      paperStyles,
    }: IFormModalProps,
    ref?: Ref<IDialogBaseRef>
  ) => {
    const maxWidthValue = modalWidthBaseSize[size as keyof typeof modalWidthBaseSize];

    const handleClose = (_event?: object, reason?: TCloseReason, isUseOnClose = true) => {
      if (disableBackdropClick && reason === 'backdropClick') {
        return false;
      }
      isUseOnClose && onClose?.();
      toggleOpen?.(false);
    };

    const handleOpen = () => {
      toggleOpen?.(true);
    };

    useImperativeHandle(ref, () => {
      return {
        show: handleOpen,
        hide: handleClose,
      };
    });

    return (
      <Dialog
        open={open}
        onClose={handleClose}
        fullWidth
        disableEscapeKeyDown
        scroll="paper"
        PaperProps={{
          style: {
            maxWidth: `${maxWidthValue}px`,
            minWidth: `${modalWidthBaseSize.xs}px`,
            height: fullHeight ? '80vh' : 'auto',
            maxHeight: '80vh',
            ...paperStyles,
          },
        }}
        sx={{
          '*::-webkit-scrollbar': {
            width: '6px',
            height: '6px',
          },
          '*::-webkit-scrollbar-thumb': {
            borderRadius: '5px',
            background: alpha(theme.palette.neutralLight[500], 0.4),
          },
          '*::-webkit-scrollbar-track': {
            background: theme.palette.neutralLight[50],
          },
        }}
      >
        <DialogTitleStyled>
          <Box>
            {typeof title === 'string' ? <Typography variant="dialogTitle">{title}</Typography> : <Box>{title}</Box>}
          </Box>
          <IconButton
            aria-label="close"
            onClick={handleClose}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitleStyled>
        <DialogContentStyled>{children}</DialogContentStyled>
      </Dialog>
    );
  }
);

export default FormModal;
