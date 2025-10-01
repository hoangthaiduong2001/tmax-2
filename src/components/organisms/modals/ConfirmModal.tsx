import React, { useImperativeHandle, useState } from 'react';

import { Close } from '@mui/icons-material';
import { Button, Dialog, IconButton } from '@mui/material';
import { Box } from '@mui/system';

import { modalWidthBaseSize } from '@/components/organisms/modals/constants';
import { DialogActionsStyled, DialogContentStyled, DialogTitleStyled } from '@/components/organisms/modals/styled';
import { CallbackType, IConfirmModalProps } from '@/components/organisms/modals/type';

import { IDialogBaseRef } from '@/types/common';

const ConfirmModal = React.forwardRef(
  (
    {
      title,
      children,
      size = 'xs',
      hiddenSubmit = false,
      submitLabel = '확인',
      cancelLabel = '취소',
      submitColor = 'primary',
    }: IConfirmModalProps,
    ref: React.Ref<IDialogBaseRef>
  ) => {
    const [open, setOpen] = useState(false);

    const maxWidthValue = modalWidthBaseSize[size as keyof typeof modalWidthBaseSize];

    const callbackRef = React.useRef<CallbackType>();

    const handleOpen = (callbackFn?: () => void) => {
      setOpen(true);
      callbackRef.current = callbackFn;
    };

    const handleClose = () => {
      setOpen(false);
    };

    const handleSubmitButton = () => {
      callbackRef.current?.();
      handleClose();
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
        scroll="paper"
        PaperProps={{
          style: { maxWidth: `${maxWidthValue}px`, minWidth: modalWidthBaseSize.xs },
        }}
      >
        <DialogTitleStyled>
          <Box sx={{ typography: 'dialogTitle' }}>
            {title}
            {/* {typeof title === 'string' ? <Typography variant="dialogTitle">{title}</Typography> : <Box>{title}</Box>} */}
          </Box>
          <IconButton onClick={handleClose}>
            <Close />
          </IconButton>
        </DialogTitleStyled>
        <DialogContentStyled sx={{ minHeight: '80px' }}>{children}</DialogContentStyled>
        <DialogActionsStyled>
          <Button
            variant="text"
            color="secondary"
            onClick={handleClose}
          >
            {cancelLabel}
          </Button>
          {!hiddenSubmit && (
            <Button
              variant="contained"
              onClick={handleSubmitButton}
              color={submitColor}
            >
              {submitLabel}
            </Button>
          )}
        </DialogActionsStyled>
      </Dialog>
    );
  }
);

export default ConfirmModal;
