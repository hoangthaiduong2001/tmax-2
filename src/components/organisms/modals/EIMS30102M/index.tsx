import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { Box, Button, Typography } from '@mui/material';

import CommonUploadFile from '@/components/atoms/uploadFile';
import { IUploadFileExcelProps } from '@/components/organisms/modals/EIMS30102M/type';
import FormModal from '@/components/organisms/modals/FormModal';

import { useUploadFileExcel } from '@/apis/hooks/message.hooks';
import { paths } from '@/routes/paths';
import { Alert } from '@/utils/alert';

const ImportExcelModal = ({ onSubmit, modalRef }: IUploadFileExcelProps) => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState<File>();

  const handleCloseImportExcelModal = () => {
    setSelectedFile(undefined);
    modalRef?.current?.hide();
  };

  const onVisibleModal = (isOpen: boolean) => setOpen(isOpen);

  const onChangeFile = (data?: File) => {
    setSelectedFile(data);
  };

  const { mutate: uploadFile } = useUploadFileExcel();
  const handleUploadFile = () => {
    const excelExtensions = ['xlsx', 'xls'];
    const fileExt = selectedFile?.name.split('.').pop();
    if (!selectedFile) {
      return;
    }

    if (fileExt && excelExtensions.includes(fileExt)) {
      uploadFile(
        { excel: selectedFile },
        {
          onSuccess: (res) => {
            onSubmit(res);
            setOpen(false);
            Alert('파일 업로드 완료', 'Info');
          },
          onError: (res) => {
            setOpen(false);
            Alert(res.message || '문제가 발생했습니다', 'Severe');
          },
        }
      );
    } else {
      Alert('이 파일을 업로드할 수 없습니다', 'Severe');
    }
    setSelectedFile(undefined);
  };

  return (
    <Box>
      <FormModal
        open={open}
        toggleOpen={onVisibleModal}
        ref={modalRef}
        title="엑셀 업로드"
        size="xs"
      >
        <Box
          padding={5}
          border="1px solid"
          height="100%"
          borderColor={(theme) => theme.palette.border['01']}
          marginBottom={5}
        >
          <Typography>양식을 다운로드 받고 지정된 양식 내에서 작성해주세요</Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '10px' }}>
            <Button
              color="secondary"
              onClick={() => navigate(paths.template.index)}
            >
              <Typography variant="contestLabel">엑셀 관리 바로가기</Typography>
            </Button>
          </Box>
        </Box>

        <CommonUploadFile
          isOpen={open}
          title="업로드할 파일 선택"
          onChangeFileSelected={onChangeFile}
          placeholder={selectedFile ? undefined : '파일선택'}
          selectedFile={selectedFile}
          // titleSx={{ marginBottom: 3, display: 'block', color: (theme) => theme.palette.neutralLight[500] }}
          titleSx={(theme) => ({
            marginBottom: 3,
            display: 'block',
            color: theme.palette.neutralLight[500],
            fontWeight: theme.typography.fontWeightMedium,
          })}
        />

        <Box
          display="flex"
          justifyContent="flex-end"
          marginTop={5}
          gap={3}
        >
          <Button
            variant="text"
            color="secondary"
            onClick={handleCloseImportExcelModal}
          >
            취소
          </Button>
          <Button
            variant="contained"
            disabled={selectedFile === undefined}
            onClick={handleUploadFile}
          >
            추가하기
          </Button>
        </Box>
      </FormModal>
    </Box>
  );
};

export default ImportExcelModal;
