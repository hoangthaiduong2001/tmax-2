import { useCallback, useEffect, useRef, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';

import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import { Box, Button, Stack, Typography } from '@mui/material';

import CommonUploadFile from '@/components/atoms/uploadFile';
import TextFieldControlLabel from '@/components/molecules/formControls/TextFieldControlLabel';
import ConfirmModal from '@/components/organisms/modals/ConfirmModal';
import {
  approvalNameColor,
  chipBackgroundColor,
  contentColor,
  stateLabel,
} from '@/components/organisms/modals/EIMS30117M/constant';
import ApprovalInquiryRejectedFormModel from '@/components/organisms/modals/EIMS30118M/model';
import {
  StyledApprovalView,
  StyledBody,
  StyledChip,
  StyledContainer,
  StyledHeader,
  StyledHeaderTitle,
  StyledItemContainer,
  StyledItemTop,
  StyledLeftHeader,
  StyledLeftViewContainer,
  StyledRightContainer,
  StyledRightHeader,
  StyledSpan,
} from '@/components/organisms/modals/EIMS30118M/styled';
import { ApprovalInquiryRejectedProps, ApprovalItemProps } from '@/components/organisms/modals/EIMS30118M/type';
import FormModal from '@/components/organisms/modals/FormModal';

import {
  useGetDeployApprovalDocumentByInterfaceId,
  useReAssignDeployApproval,
} from '@/apis/hooks/deployApprovalDocumentManagement.hook';
import { useDownloadFile } from '@/apis/hooks/file.hooks';
import { Alert } from '@/utils/alert';
import { handleDownloadFile } from '@/utils/helpers/file';

import { EMimeTypes } from '@/constants/enum';
import { maxModalBodyHeight } from '@/constants/maxModalBodyHeight';
import theme from '@/theme';
import { IDialogBaseRef } from '@/types/common';

const resolver = classValidatorResolver(ApprovalInquiryRejectedFormModel);

const ApprovalInquiryRejected = ({
  interfaceResourceId,
  modalRef,
  onReAssignSuccess,
}: ApprovalInquiryRejectedProps) => {
  const [open, setOpen] = useState<boolean>(false);

  const confirmResubmitModalRef = useRef<IDialogBaseRef>(null);

  const onChangeVisibleModal = (isOpen: boolean) => setOpen(isOpen);

  const { mutate: downloadFileMutate } = useDownloadFile();

  const [selectedFile, setSelectedFile] = useState<{ data?: File; isKeepAttachment: boolean }>({
    data: undefined,
    isKeepAttachment: true,
  });

  const onChangeFile = (data?: File) => {
    setSelectedFile({ data, isKeepAttachment: false });
  };

  const onClickDownloadFile = () => {
    const { resourceId, name = '' } = attachment || {};

    if (resourceId) {
      const separateList = name.split('.');

      downloadFileMutate(resourceId, {
        onSuccess: (file: Blob) => {
          handleDownloadFile(file, `${name}`, EMimeTypes[separateList[separateList.length - 1]]);
        },
      });
    }
  };

  const {
    control,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<ApprovalInquiryRejectedFormModel>({
    resolver,
    values: { content: '', title: '' },
  });

  const { data: approvalDocumentData } = useGetDeployApprovalDocumentByInterfaceId({
    resourceId: interfaceResourceId,
    isEnabled: open,
  });

  const { approvals = [], attachment, content, creator, title, resourceId } = approvalDocumentData || {};

  const { mutate: reAssignDeployApprovalDocument, isLoading: isResubmitLoading } = useReAssignDeployApproval();

  const onClickResubmit = (data: ApprovalInquiryRejectedFormModel) => {
    confirmResubmitModalRef.current?.show(() => {
      if (resourceId) {
        reAssignDeployApprovalDocument(
          {
            resourceId,
            data: {
              request: {
                attachmentResourceId: selectedFile?.isKeepAttachment ? attachment?.resourceId : undefined,
                ...data,
              },
              attachment: selectedFile?.data,
            },
          },
          {
            onError: (error) => {
              Alert(error.message || 'Something went wrong!', 'Severe');
            },
            onSuccess: () => {
              Alert('결재 재상신 되었습니다.', 'Info');
              onChangeVisibleModal(false);
              onReAssignSuccess();
            },
          }
        );
        return;
      }

      Alert('Something went wrong!', 'Severe');
    });
  };

  approvals?.sort((a, b) => (a?.sequence === undefined || b.sequence === undefined ? -1 : +a.sequence - +b.sequence));

  const renderApproverItem = useCallback(({ index, item }: ApprovalItemProps) => {
    const { state = 'default' } = item;
    return (
      <StyledItemContainer key={index}>
        <StyledItemTop>
          <Typography
            color={theme.palette.neutralLight[500]}
            variant="listTitle"
          >
            결재자 {index + 1}
          </Typography>

          <StyledApprovalView>
            <StyledSpan color={approvalNameColor?.[state]}>{item?.approver?.name}</StyledSpan>

            <StyledChip backgroundColor={chipBackgroundColor?.[state]}>
              <StyledSpan color={contentColor?.[state]}>{stateLabel?.[state]}</StyledSpan>
            </StyledChip>
          </StyledApprovalView>
        </StyledItemTop>

        <Box sx={{ width: '100%', marginTop: '6px', paddingBottom: '18px' }}>
          <StyledSpan color={item?.content ? 'black' : theme.palette.neutralLight[400]}>
            {item.content || '미승인 상태입니다.'}
          </StyledSpan>
        </Box>
      </StyledItemContainer>
    );
  }, []);

  useEffect(() => {
    reset({ content: content || '', title: title || '' });
  }, [approvalDocumentData]);

  useEffect(() => {
    if (!open) {
      reset({ content: approvalDocumentData?.content || '', title: approvalDocumentData?.title });
      setSelectedFile({
        data: undefined,
        isKeepAttachment: true,
      });
    }
  }, [open]);

  return (
    <FormModal
      open={open}
      toggleOpen={onChangeVisibleModal}
      ref={modalRef}
      title="결재 상신"
      size="xl"
    >
      <StyledContainer maxHeight={maxModalBodyHeight}>
        <StyledLeftViewContainer>
          <StyledHeader>
            <StyledLeftHeader>
              <StyledSpan>기안자</StyledSpan>
            </StyledLeftHeader>

            <StyledRightHeader>
              <StyledSpan>{creator?.name}</StyledSpan>
            </StyledRightHeader>
          </StyledHeader>

          <StyledBody>{approvals?.map((item, index) => renderApproverItem({ index, item }))}</StyledBody>
        </StyledLeftViewContainer>

        <StyledRightContainer>
          <Box sx={{ display: 'flex', alignItems: 'flex-start', flexDirection: 'column' }}>
            <StyledHeaderTitle>상신 내용</StyledHeaderTitle>

            <Stack
              direction="column"
              width="100%"
            >
              <Typography
                marginBottom={1}
                variant="listTitle"
                color={(theme) => theme.palette.text.secondary}
              >
                제목 <Typography color="primary">*</Typography>
              </Typography>

              <Controller
                name="title"
                control={control}
                render={({ field: { onChange, value } }) => (
                  <TextFieldControlLabel
                    value={value}
                    onChange={onChange}
                    errorMessage={errors.title?.message}
                    controlSx={{ padding: 0 }}
                    placeholder="제목 작성"
                  />
                )}
              />
            </Stack>

            <Stack
              marginTop={5}
              direction="column"
              width="100%"
            >
              <Typography
                marginBottom={1}
                variant="listTitle"
                color={(theme) => theme.palette.text.secondary}
              >
                내용 <Typography color="primary">*</Typography>
              </Typography>

              <Controller
                name="content"
                control={control}
                render={({ field: { onChange, value } }) => (
                  <TextFieldControlLabel
                    value={value}
                    onChange={onChange}
                    placeholder="내용 작성"
                    multiline
                    rows={7}
                    errorMessage={errors.content?.message}
                    controlSx={{ padding: 0 }}
                  />
                )}
              />
            </Stack>
          </Box>

          <Stack
            marginTop="10px"
            direction="column"
          >
            <CommonUploadFile
              isOpen={open}
              onChangeFileSelected={onChangeFile}
              title="첨부파일"
              buttonLabel="파일 찾기"
              titleSx={(theme) => ({
                color: theme?.palette?.text.secondary,
              })}
              selectedFile={selectedFile.data}
              acceptExtensions={['png', 'xls', 'xlsx']}
              onClickedDownload={onClickDownloadFile}
              defaultFileName={attachment?.name}
            />
          </Stack>
        </StyledRightContainer>
      </StyledContainer>

      <Box
        display="flex"
        justifyContent="flex-end"
        gap="10px"
      >
        <Button
          variant="text"
          onClick={() => onChangeVisibleModal(false)}
          disabled={isResubmitLoading}
          color="secondary"
        >
          닫기
        </Button>

        <Button
          variant="contained"
          onClick={handleSubmit(onClickResubmit)}
          disabled={isResubmitLoading}
        >
          재상신
        </Button>
      </Box>

      <ConfirmModal
        size="xs"
        ref={confirmResubmitModalRef}
        title="재상신 하시겠습니까?"
        submitLabel="승인"
      >
        결재선을 초기화하고 기안을 재 상신 합니다.
      </ConfirmModal>
    </FormModal>
  );
};

export default ApprovalInquiryRejected;
