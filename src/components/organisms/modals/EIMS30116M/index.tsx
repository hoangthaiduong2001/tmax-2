import { useCallback, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';

import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import { Box, Button, Stack, Tooltip, Typography } from '@mui/material';

import CommonTextField from '@/components/atoms/input/CommonTextField';
import ConfirmModal from '@/components/organisms/modals/ConfirmModal';
import ApprovalInquiryAuthorizationFormModel from '@/components/organisms/modals/EIMS30116M/model';
import { StyledApprovalView, StyledSpan } from '@/components/organisms/modals/EIMS30116M/styled';
import { ApprovalInquiryAuthorizationProps, ApprovalItemProps } from '@/components/organisms/modals/EIMS30116M/type';
import {
  approvalNameColor,
  chipBackgroundColor,
  contentColor,
  stateLabel,
} from '@/components/organisms/modals/EIMS30117M/constant';
import {
  StyledBody,
  StyledChip,
  StyledContainer,
  StyledContentContainer,
  StyledFileName,
  StyledHeader,
  StyledHeaderTitle,
  StyledItemContainer,
  StyledItemTop,
  StyledLeftHeader,
  StyledLeftViewContainer,
  StyledRightContainer,
  StyledRightHeader,
  StyledTitleSpan,
} from '@/components/organisms/modals/EIMS30118M/styled';
import FormModal from '@/components/organisms/modals/FormModal';

import { DeployApprovalStateEnum } from '@/apis/generated/data-contracts';
import {
  useApproveDeployApprovalDocument,
  useGetDeployApprovalDocumentByInterfaceId,
  useRejectDeployApprovalDocument,
} from '@/apis/hooks/deployApprovalDocumentManagement.hook';
import { useDownloadFile } from '@/apis/hooks/file.hooks';
import { Alert } from '@/utils/alert';
import { handleDownloadFile } from '@/utils/helpers/file';
import { useAuth } from '@/utils/hooks/useAuth';

import { EMimeTypes } from '@/constants/enum';
import { maxModalBodyHeight } from '@/constants/maxModalBodyHeight';
import theme from '@/theme';
import { IDialogBaseRef } from '@/types/common';

const resolver = classValidatorResolver(ApprovalInquiryAuthorizationFormModel);

const ApprovalInquiryAuthorization = ({
  interfaceResourceId,
  modalRef,
  onRejectSuccess,
  onApprovalSuccess,
}: ApprovalInquiryAuthorizationProps) => {
  const [open, setOpen] = useState<boolean>(false);
  const { user } = useAuth();

  const onChangeVisibleModal = (isOpen: boolean) => setOpen(isOpen);

  const confirmRejectModalRef = useRef<IDialogBaseRef>(null);
  const confirmApproveModalRef = useRef<IDialogBaseRef>(null);

  const { data: approvalDocumentData } = useGetDeployApprovalDocumentByInterfaceId({
    resourceId: interfaceResourceId,
    isEnabled: open,
  });

  const { mutate: approveDeployApprovalDocumentExecute, isLoading: isApproveDeployLoading } =
    useApproveDeployApprovalDocument();

  const { mutate: rejectDeployApprovalDocumentExecute, isLoading: isRejectDeployLoading } =
    useRejectDeployApprovalDocument();

  const { approvals, attachment, content, creator, title, resourceId } = approvalDocumentData || {};

  const isNotCurrentApprover =
    (approvals || []).find((item) => item.approver?.id === user?.id)?.state !== DeployApprovalStateEnum.PROGRESS;

  const isViewOnly =
    (approvals || []).every((item) => item.state === DeployApprovalStateEnum.APPROVED) || isNotCurrentApprover;

  const isDisableButton = isNotCurrentApprover || isApproveDeployLoading || isRejectDeployLoading;

  approvals?.sort((a, b) => (a?.sequence === undefined || b.sequence === undefined ? -1 : +a.sequence - +b.sequence));

  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<ApprovalInquiryAuthorizationFormModel>({
    resolver,
    values: { content: '' },
  });

  const { mutate: downloadFileMutate } = useDownloadFile();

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

  const onClickApproveDeployDocument = ({ content }: ApprovalInquiryAuthorizationFormModel) => {
    if (!resourceId) {
      return;
    }

    confirmApproveModalRef.current?.show(() => {
      approveDeployApprovalDocumentExecute(
        { resourceId: resourceId, data: { content: content || undefined } },
        {
          onSuccess: () => {
            Alert('결재 완료되었습니다.', 'Info');
            onChangeVisibleModal(false);
            onApprovalSuccess();
            reset({ content: '' });
          },
          onError: (error) => {
            Alert(error.message || 'Something went wrong!', 'Severe');
          },
        }
      );
    });

    return;
  };

  const onClickRejectDeployDocument = ({ content }: ApprovalInquiryAuthorizationFormModel) => {
    if (!resourceId) {
      return;
    }

    confirmRejectModalRef.current?.show(() =>
      rejectDeployApprovalDocumentExecute(
        { resourceId: resourceId, data: { content: content || undefined } },
        {
          onSuccess: () => {
            Alert('결재 반려 되었습니다.', 'Info');
            onChangeVisibleModal(false);
            onRejectSuccess();
            reset({ content: '' });
          },
          onError: (error) => {
            Alert(error.message || 'Something went wrong!', 'Severe');
          },
        }
      )
    );
  };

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
            {item?.content || '미승인 상태입니다.'}
          </StyledSpan>
        </Box>
      </StyledItemContainer>
    );
  }, []);

  const renderDownloadView = () => {
    return (
      <div>
        <StyledTitleSpan>첨부파일</StyledTitleSpan>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Tooltip
            title={attachment?.name}
            disableHoverListener={!attachment?.name}
            disableFocusListener
            disableTouchListener
            placement="bottom-start"
          >
            <StyledFileName>{attachment?.name}</StyledFileName>
          </Tooltip>

          <Button
            sx={{ width: '34px', height: '34px', borderRadius: '34px', padding: '0px' }}
            variant="text"
            color="secondary"
            onClick={onClickDownloadFile}
          >
            <FileDownloadOutlinedIcon sx={{ width: '18px', height: '18px' }} />
          </Button>
        </Box>
      </div>
    );
  };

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
          <Stack
            flexDirection="column"
            flex={1}
          >
            <StyledHeaderTitle>상신 내용</StyledHeaderTitle>

            <Stack
              flexDirection="column"
              flex={1}
              overflow="auto"
            >
              <StyledContentContainer>
                <StyledTitleSpan>제목</StyledTitleSpan>
                <StyledSpan marginBottom={8}>{title}</StyledSpan>
              </StyledContentContainer>

              <StyledContentContainer>
                <StyledTitleSpan>내용</StyledTitleSpan>
                <StyledSpan marginBottom={8}>{content}</StyledSpan>
              </StyledContentContainer>

              {!!attachment?.name && !isViewOnly && renderDownloadView()}
            </Stack>

            {!isViewOnly ? (
              <CommonTextField
                label={'결재내용'}
                placeholder="승인/반려 내용 입력해주세요."
                labelPosition="top"
                minRows={3}
                multiline
                margin="0px"
                readOnly={isDisableButton}
                {...register('content')}
                errorMessage={errors.content?.message}
                maxLength={100}
              />
            ) : (
              !!attachment?.name && renderDownloadView()
            )}
          </Stack>
        </StyledRightContainer>
      </StyledContainer>

      <Box
        display="flex"
        justifyContent="flex-end"
        gap="10px"
      >
        {isViewOnly ? (
          <Button
            variant="text"
            onClick={() => onChangeVisibleModal(false)}
            color="inherit"
          >
            닫기
          </Button>
        ) : (
          <>
            <Button
              variant="contained"
              onClick={handleSubmit(onClickRejectDeployDocument)}
              color="error"
              disabled={isDisableButton}
            >
              반려
            </Button>

            <Button
              variant="contained"
              onClick={handleSubmit(onClickApproveDeployDocument)}
              disabled={isDisableButton}
            >
              승인
            </Button>
          </>
        )}
      </Box>

      <ConfirmModal
        size="xs"
        ref={confirmRejectModalRef}
        title="반려 하시겠습니까?"
        submitLabel="반려"
        submitColor="error"
      >
        해당 결재를 반려하시겠습니까?
        <br /> 모든 결재선을 취소하고 반려합니다.
      </ConfirmModal>

      <ConfirmModal
        size="xs"
        ref={confirmApproveModalRef}
        title="승인 하시겠습니까?"
        submitLabel="승인"
        cancelLabel="취소"
      >
        해당 결재를 승인하시겠습니까?
        <br />
        다음 결재자가 있는 경우엔 다음 결재자에게 전달합니다.
      </ConfirmModal>
    </FormModal>
  );
};

export default ApprovalInquiryAuthorization;
