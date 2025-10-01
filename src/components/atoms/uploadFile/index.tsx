import { useEffect, useMemo, useRef, useState } from 'react';

import CloseIcon from '@mui/icons-material/Close';
import { Button, Stack, Tooltip, Typography } from '@mui/material';

import {
  StyledLinkFile,
  StyledRemoveIcon,
  StyledUploadWrapper,
  UploadFileInputStyled,
} from '@/components/atoms/uploadFile/styled';
import { TUploadFileProps } from '@/components/atoms/uploadFile/types';

import { componentSize } from '@/constants/theme';

const CommonUploadFile = ({
  isOpen,
  title,
  buttonLabel = '파일 찾기',
  titleSx = {},
  placeholder,
  errorMessage = '',
  onChangeFileSelected = undefined,
  acceptExtensions = [],
  defaultFileName = '',
  onClickedDownload,
}: TUploadFileProps) => {
  const [fileError, setFileError] = useState<string | undefined>();

  const [defaultValue, setdefaultValue] = useState<string>('');

  const inputElement = useRef<HTMLInputElement | null>(null);

  const handleFileChange = () => {
    if (inputElement.current && inputElement.current.files && inputElement.current.files.length > 0) {
      const selectedFile = inputElement.current.files[0];
      onChangeFileSelected?.(selectedFile);
    }
  };

  const handleDownloadFile = () => {
    if (!inputElement?.current?.value && !!defaultValue) {
      onClickedDownload?.();
      return;
    }

    if (inputElement.current && inputElement.current.files && inputElement.current.files[0]) {
      const a = document.createElement('a');
      a.href = window.URL.createObjectURL(inputElement.current.files[0]);
      a.download = inputElement.current.files[0].name;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  };

  const handleRemoveFile = () => {
    if (inputElement.current) {
      inputElement.current.value = '';
    }

    setdefaultValue('');
    onChangeFileSelected?.(undefined);
    setFileError('');
  };

  const validExtensions = useMemo(
    () => acceptExtensions.map((extension) => '.' + extension).join(','),
    [acceptExtensions]
  );

  useEffect(() => {
    setdefaultValue(defaultFileName);
  }, [defaultFileName]);

  useEffect(() => {
    setFileError('');
  }, [isOpen]);

  useEffect(() => {
    if (!fileError) {
      setFileError(errorMessage);
    }
  }, [errorMessage]);

  return (
    <StyledUploadWrapper>
      {title && <Typography sx={titleSx}>{title}</Typography>}

      <UploadFileInputStyled
        type="file"
        onChange={handleFileChange}
        ref={inputElement}
        accept={validExtensions}
      />

      <Stack
        alignItems="center"
        justifyContent="space-between"
        spacing={2}
        height="28px"
      >
        <StyledLinkFile
          isInvalid={!!fileError}
          sx={{
            textDecoration: `${placeholder ? 'none' : ''}`,
          }}
        >
          <Typography
            component="p"
            color={(theme) => theme.palette.text.placeholder}
          >
            {placeholder}
          </Typography>
          <Tooltip
            title={inputElement?.current?.files?.[0]?.name || defaultValue}
            followCursor
          >
            <span onClick={handleDownloadFile}>{inputElement?.current?.files?.[0]?.name || defaultValue || ''}</span>
          </Tooltip>

          {(inputElement?.current?.value || defaultValue) && (
            <StyledRemoveIcon
              onClick={handleRemoveFile}
              size="small"
            >
              <CloseIcon />
            </StyledRemoveIcon>
          )}
        </StyledLinkFile>

        <Button
          variant="outlined"
          color="secondary"
          className="modalSearchButton"
          sx={{ height: '28px', whiteSpace: 'nowrap', width: componentSize.buttonSearchModal }}
          onClick={() => inputElement?.current?.click()}
        >
          {buttonLabel}
        </Button>
      </Stack>

      {fileError && <Typography color="error">{fileError}</Typography>}
    </StyledUploadWrapper>
  );
};

export default CommonUploadFile;
