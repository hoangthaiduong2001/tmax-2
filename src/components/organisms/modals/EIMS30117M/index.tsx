import { useCallback, useState } from 'react';

import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import { Box, Button, Tooltip, Typography } from '@mui/material';

import {
  approvalNameColor,
  chipBackgroundColor,
  contentColor,
  stateLabel,
} from '@/components/organisms/modals/EIMS30117M/constant';
import { ApprovalInquiryProps, ApprovalItemProps } from '@/components/organisms/modals/EIMS30117M/type';
import {
  StyledApprovalView,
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
  StyledSpan,
  StyledTitleSpan,
} from '@/components/organisms/modals/EIMS30118M/styled';
import FormModal from '@/components/organisms/modals/FormModal';

import { useGetDeployApprovalDocumentByInterfaceId } from '@/apis/hooks/deployApprovalDocumentManagement.hook';
import { useDownloadFile } from '@/apis/hooks/file.hooks';
import { handleDownloadFile } from '@/utils/helpers/file';

import { EMimeTypes } from '@/constants/enum';
import { maxModalBodyHeight } from '@/constants/maxModalBodyHeight';
import theme from '@/theme';

const ApprovalInquiry = ({ resourceId, modalRef }: ApprovalInquiryProps) => {
  const [open, setOpen] = useState<boolean>(false);

  const onChangeVisibleModal = (isOpen: boolean) => setOpen(isOpen);

  const { data: approvalDocumentData } = useGetDeployApprovalDocumentByInterfaceId({ resourceId, isEnabled: open });

  const { approvals, attachment, content, creator, title } = approvalDocumentData || {};
  approvals?.sort((a, b) => (a?.sequence === undefined || b.sequence === undefined ? -1 : +a.sequence - +b.sequence));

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
          <Box sx={{ display: 'flex', alignItems: 'flex-start', flexDirection: 'column', overflow: 'auto', flex: 1 }}>
            <StyledHeaderTitle>상신 내용</StyledHeaderTitle>

            <StyledContentContainer>
              <StyledTitleSpan>제목</StyledTitleSpan>
              <StyledSpan marginBottom={8}>{title}</StyledSpan>
            </StyledContentContainer>

            <StyledContentContainer>
              <StyledTitleSpan>내용</StyledTitleSpan>
              <StyledSpan marginBottom={8}>{content}</StyledSpan>
            </StyledContentContainer>
          </Box>
          {!!attachment?.name && (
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
          )}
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
          color="inherit"
        >
          닫기
        </Button>
      </Box>
    </FormModal>
  );
};

export default ApprovalInquiry;
