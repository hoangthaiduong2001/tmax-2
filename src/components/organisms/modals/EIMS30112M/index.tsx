import { useEffect, useState } from 'react';

import { Box, Button, Stack } from '@mui/material';

import NotificationCard from '@/components/organisms/modals/EIMS30112M/NotificationCard';
import { TNotificationHistoryModalProps } from '@/components/organisms/modals/EIMS30112M/types';
import FormModal from '@/components/organisms/modals/FormModal';

import { UserNotificationDto } from '@/apis/generated/data-contracts';
import { useGetNotification } from '@/apis/hooks/user.hooks';
import { useAuth } from '@/utils/hooks/useAuth';

const NotificationHistoryModal = ({ handleCancel, modalRef }: TNotificationHistoryModalProps) => {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [isEndList, setIsEndList] = useState(true);
  const [isLastList, setIsLastList] = useState(false);
  const [notificationData, setNotificationData] = useState<UserNotificationDto[]>([]);
  const [lastResourceId, setLastResourceId] = useState<number | undefined>(undefined);

  const onVisibleModal = (isOpen: boolean) => setOpen(isOpen);

  useGetNotification({
    userNotificationParams: { userResourceId: user?.resourceId || 0, lastResourceId },
    isEnabled: open && isEndList && !isLastList,
    onSuccess: (data) => {
      const currentContents = data.content;
      if (currentContents?.length) {
        setLastResourceId(currentContents?.[currentContents?.length - 1].resourceId);
        setNotificationData((prev) => [...prev, ...(currentContents || [])]);
        setIsEndList(false);
        setIsLastList(!!data.last);
      }
    },
  });

  useEffect(() => {
    return () => {
      setNotificationData([]);
      setLastResourceId(undefined);
      setIsEndList(true);
      setIsLastList(false);
    };
  }, [open]);

  return (
    <FormModal
      open={open}
      toggleOpen={onVisibleModal}
      ref={modalRef}
      title="알림 내역"
      size="xs"
      fullHeight
    >
      <Stack
        flexDirection="column"
        height="100%"
      >
        <Box
          component="div"
          display="flex"
          gap={4}
          flexDirection="column"
          sx={{ overflowX: 'hidden' }}
          onScroll={(event) => {
            const { scrollHeight, scrollTop, clientHeight } = event.currentTarget;
            if (scrollHeight - clientHeight < scrollTop + 10) setIsEndList(true);
          }}
          flex={1}
        >
          {notificationData.length ? (
            notificationData?.map((value) => (
              <NotificationCard
                {...value}
                key={value.resourceId}
                closeModal={() => {
                  modalRef.current?.hide();
                }}
              />
            ))
          ) : (
            <Stack
              alignItems="center"
              justifyContent="center"
              flex={1}
              color={({ palette }) => palette.text.secondary}
            >
              알림이 없습니다.
            </Stack>
          )}
        </Box>
        <Stack
          paddingTop={6}
          justifyContent="flex-end"
        >
          <Button
            color="secondary"
            variant="text"
            onClick={() => {
              modalRef.current?.hide();
              handleCancel?.();
            }}
          >
            닫기
          </Button>
        </Stack>
      </Stack>
    </FormModal>
  );
};

export default NotificationHistoryModal;
