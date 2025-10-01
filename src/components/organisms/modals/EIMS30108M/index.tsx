import { useState } from 'react';

import { Box, Button, Stack, Tab, Tabs, Typography } from '@mui/material';

import CommonCollapse from '@/components/molecules/commonCollapse';
import MessageDetailTabView from '@/components/organisms/modals/EIMS30108M/components/MessageDetailTabView';
import MessageReviewModalTable from '@/components/organisms/modals/EIMS30108M/components/MessageReviewModalTable';
import {
  columnCommonHeaderMessageOptions,
  ETabName,
  mappingTabProps,
} from '@/components/organisms/modals/EIMS30108M/constants';
import { TMessageReviewProps } from '@/components/organisms/modals/EIMS30108M/type';
import FormModal from '@/components/organisms/modals/FormModal';

import { maxModalBodyHeight } from '@/constants/maxModalBodyHeight';

const MessageReviewModal = ({ handleClose, modalRef, messageData }: TMessageReviewProps) => {
  const [tab, setTab] = useState(0);
  const [open, setOpen] = useState<boolean>(false);

  const handleChangeTab = (_event: React.SyntheticEvent, newValue: number) => {
    setTab(newValue);
  };

  const onVisibleModal = (isOpen: boolean) => setOpen(isOpen);

  const { sourceSystem, targetSystem, header } = messageData;

  return (
    <FormModal
      open={open}
      toggleOpen={onVisibleModal}
      ref={modalRef}
      title="메시지 리뷰"
      size="xxxl"
      paperStyles={{ width: '1204px' }}
      fullHeight
    >
      <Stack
        direction="column"
        height="100%"
      >
        <Tabs
          className="mainTab"
          value={tab}
          onChange={handleChangeTab}
          variant="fullWidth"
          TabIndicatorProps={{
            sx: { backgroundColor: (theme) => theme.palette.border['03'] },
          }}
        >
          <Tab
            label={
              <Typography
                variant="tabTag"
                color={({ palette }) => (tab === ETabName.request ? palette.text.primary : palette.text.secondary)}
              >
                요청메시지
              </Typography>
            }
            {...mappingTabProps(0)}
          />
          <Tab
            label={
              <Typography
                variant="tabTag"
                color={({ palette }) => (tab === ETabName.response ? palette.text.primary : palette.text.secondary)}
              >
                응답메시지
              </Typography>
            }
            {...mappingTabProps(1)}
          />
        </Tabs>
        <Box
          maxHeight={maxModalBodyHeight}
          overflow="auto"
        >
          <CommonCollapse title="공통헤더메시지">
            <MessageReviewModalTable
              columnOptions={columnCommonHeaderMessageOptions}
              tableName="Common-header-message-table"
              data={header?.messageFields}
              maxWidth="unset"
            />
          </CommonCollapse>
          {tab === ETabName.response ? (
            <MessageDetailTabView
              interfaceSourceSystem={sourceSystem?.requestMessage}
              interfaceTargetSystem={targetSystem?.requestMessage}
            />
          ) : (
            <MessageDetailTabView
              type="response"
              interfaceSourceSystem={sourceSystem?.responseMessage}
              interfaceTargetSystem={targetSystem?.responseMessage}
            />
          )}
        </Box>
        <Stack
          paddingTop={6}
          justifyContent="flex-end"
          marginTop="auto"
        >
          <Button
            color="secondary"
            variant="text"
            onClick={() => {
              modalRef.current?.hide();
              handleClose?.();
            }}
          >
            닫기
          </Button>
        </Stack>
      </Stack>
    </FormModal>
  );
};

export default MessageReviewModal;
