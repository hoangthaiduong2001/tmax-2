import { useRef } from 'react';

import { Logout } from '@mui/icons-material';
import { IconButton, Stack, Typography } from '@mui/material';

import AccountWrapper from '@/components/molecules/userLogout/styled';
import ConfirmModal from '@/components/organisms/modals/ConfirmModal';
import NotificationHistoryModal from '@/components/organisms/modals/EIMS30112M';
import UserInfoModal from '@/components/organisms/modals/EIMS30120M';
import { LogoutWrapper, UserAvatar } from '@/components/organisms/sidebar/styled';

import { useGetUserByResourceId } from '@/apis/hooks/user.hooks';
import { BellIcon } from '@/assets/icons';
import { useAuth } from '@/utils/hooks/useAuth';

import { IDialogBaseRef } from '@/types/common';

const UserLogout = () => {
  const confirmModalRef = useRef<IDialogBaseRef>(null);
  const userInfoModalRef = useRef<IDialogBaseRef>(null);
  const notificationModalRef = useRef<IDialogBaseRef>(null);

  const { user, signOut } = useAuth();

  const { data: userInfoResponse } = useGetUserByResourceId({
    resourceId: user?.resourceId || 0,
  });

  const onClickSignOut = () => {
    confirmModalRef.current?.show(() => {
      signOut();
    });
  };

  const handleClickOpenUserInfoModal = () => {
    userInfoModalRef.current?.show();
  };

  const handleClickOpenNotificationModal = () => notificationModalRef.current?.show();

  return (
    <LogoutWrapper>
      <AccountWrapper
        spacing={3}
        alignItems="center"
        onClick={handleClickOpenUserInfoModal}
      >
        <UserAvatar>
          <Typography
            variant="base"
            sx={{ fontWeight: (theme) => theme.typography.fontWeightMedium }}
          >
            {userInfoResponse?.name?.[0]}
          </Typography>
        </UserAvatar>
        <Typography variant="sidebarParent">{userInfoResponse?.name}</Typography>
      </AccountWrapper>
      <Stack gap={3}>
        <IconButton
          sx={{ padding: '5px', width: 28, height: 28 }}
          size="large"
          onClick={handleClickOpenNotificationModal}
        >
          <BellIcon />
        </IconButton>
        <IconButton
          sx={{ padding: '5px' }}
          size="large"
          onClick={onClickSignOut}
        >
          <Logout sx={(theme) => ({ color: theme.palette.neutralLight[400], fontSize: 18 })} />
        </IconButton>
      </Stack>
      <ConfirmModal
        size="xs"
        ref={confirmModalRef}
        title=""
      >
        로그아웃하시겠습니까?
      </ConfirmModal>
      <UserInfoModal modalRef={userInfoModalRef} />
      <NotificationHistoryModal modalRef={notificationModalRef} />
    </LogoutWrapper>
  );
};

export default UserLogout;
