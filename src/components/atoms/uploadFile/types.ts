import { SxProps, Theme } from '@mui/material';

export type fileExtension = 'xlsx' | 'xls' | 'png';

export type TRefUploadFile = {
  setError: (error?: string) => void;
  validate: (options?: { isRequired?: boolean; typeofFile?: fileExtension[] }) => void;
};

export type TUploadFileProps = {
  selectedFile?: File;
  isOpen?: boolean;
  title?: string;
  buttonLabel?: string;
  titleSx?: SxProps<Theme>;
  onChangeFileSelected?: (data?: File) => void;
  placeholder?: string;
  acceptExtensions?: fileExtension[];
  errorMessage?: string;
  defaultFileName?: string;
  onClickedDownload?: () => void;
};
