import { useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';

import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import { DeleteOutline, SaveAsOutlined } from '@mui/icons-material';
import { Button, Typography } from '@mui/material';

import PageTitle from '@/components/molecules/pageTitle';
import Header from '@/components/organisms/header';
import ConfirmModal from '@/components/organisms/modals/ConfirmModal';

import { RegisterUserRequestRoleEnum, UpdateUserRequestRoleEnum } from '@/apis/generated/data-contracts';
import { useDeleteUser, useGetUserByResourceId, useResetUserPassword, useUpdateUser } from '@/apis/hooks/user.hooks';
import { userFormDefaultValues } from '@/pages/user-manage/EIMS90102P/const';
import { UserModel } from '@/pages/user-manage/EIMS90102P/models';
import { userEditBreadCrumbs } from '@/pages/user-manage/EIMS90103P/constants';
import UserForm from '@/pages/user-manage/SharedComponents/UserForm';
import { paths } from '@/routes/paths';
import { Alert } from '@/utils/alert';

import { BooleanString } from '@/constants/enum';
import { PageActionsWrapper, PageContentWrapper } from '@/styled/components';
import { IDialogBaseRef } from '@/types/common';

const resolver = classValidatorResolver(UserModel);

const EditUser = () => {
  const params = useParams();
  const id = params.id;
  const deleteModalRef = useRef<IDialogBaseRef>(null);
  const navigate = useNavigate();

  const { data: userInfo } = useGetUserByResourceId({
    resourceId: Number(id),
    onError: (err) => {
      Alert(err.message || 'Something went wrong', 'Severe');
      navigate(paths.user.index);
    },
  });

  const { isLoading: isDeleteUserLoading, mutate: deleteUser } = useDeleteUser();

  const { mutate: updateUserMutate, isLoading: isLoadingUpdateUserInfo } = useUpdateUser({
    resourceId: Number(id),
  });

  const { mutate: changeUserPasswordMutate, isLoading: isLoadingChangePassword } = useResetUserPassword({
    resourceId: Number(id),
  });

  const {
    control,
    handleSubmit,
    formState: { isDirty, errors },
    reset,
  } = useForm({ resolver, defaultValues: userFormDefaultValues });

  const handleDeleteUser = () => {
    deleteModalRef?.current?.show(() =>
      deleteUser(Number(id), {
        onSuccess: () => {
          Alert('삭제가 완료되었습니다', 'Info');
          navigate(paths.user.index);
        },
        onError: (err) => {
          Alert(err.message || 'Something went wrong', 'Severe');
        },
      })
    );
  };

  const handleUpdateUser = (values: UserModel) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { id, password, confirmPassword, ...other } = values;
    const payload = {
      ...other,
      role: other.role as unknown as UpdateUserRequestRoleEnum,
      inUse: other.inUse as unknown as boolean,
      isLocked: other.isLocked as unknown as boolean,
    };
    if (password !== userFormDefaultValues.password) {
      changeUserPasswordMutate(password, {
        onError: (error) => {
          Alert(error.message || 'Something went wrong', 'Severe');
        },
      });
    }
    updateUserMutate(payload, {
      onSuccess: () => {
        Alert('저장이 완료되었습니다', 'Info');
        navigate(paths.user.index);
      },
    });
  };

  useEffect(() => {
    if (userInfo && Object.keys(userInfo).length) {
      reset({
        id: userInfo?.id ?? '',
        email: userInfo?.email ?? '',
        name: userInfo?.name ?? '',
        phoneNumber: userInfo?.phoneNumber ?? '',
        contactNumber: userInfo?.contactNumber ?? '',
        companyName: userInfo?.companyName ?? '',
        partName: userInfo?.partName ?? '',
        positionName: userInfo?.positionName ?? '',
        inUse: userInfo?.inUse as unknown as BooleanString,
        isLocked: userInfo?.isLocked as unknown as BooleanString,
        role: userInfo?.role as unknown as RegisterUserRequestRoleEnum,
        password: '',
        confirmPassword: '',
      });
    }
  }, [userInfo]);

  return (
    <>
      <Header>
        <PageTitle
          breadcrumbs={userEditBreadCrumbs}
          title="사용자 편집"
        />
        <PageActionsWrapper>
          <Button
            variant="contained"
            startIcon={<DeleteOutline />}
            color="error"
            size="large"
            onClick={handleDeleteUser}
            disabled={isDeleteUserLoading}
          >
            삭제하기
          </Button>
          <Button
            variant="contained"
            startIcon={<SaveAsOutlined />}
            size="large"
            onClick={handleSubmit(handleUpdateUser)}
            disabled={!isDirty || isLoadingUpdateUserInfo || isLoadingChangePassword}
          >
            저장하기
          </Button>
        </PageActionsWrapper>
      </Header>

      <PageContentWrapper>
        <UserForm
          isEdit
          control={control}
          errors={errors}
        />
      </PageContentWrapper>

      <ConfirmModal
        size="xs"
        ref={deleteModalRef}
        title="삭제하시겠습니까?"
        submitColor="error"
        submitLabel="삭제"
        cancelLabel="닫기"
      >
        <Typography>
          사용자를 삭제하시겠습니까?
          <br />
          삭제한 사용자는 되돌릴 수 없습니다.
        </Typography>
      </ConfirmModal>
    </>
  );
};

export default EditUser;
