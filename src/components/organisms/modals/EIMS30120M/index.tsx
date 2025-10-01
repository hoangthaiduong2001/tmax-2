import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';

import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import { Button, Stack, TextField, Tooltip, Typography } from '@mui/material';

import LabelField from '@/components/atoms/label';
import TextFieldControlLabel from '@/components/molecules/formControls/TextFieldControlLabel';
import { roleOptions } from '@/components/organisms/modals/EIMS30120M/constants';
import { PasswordModel, UserModelUpdate } from '@/components/organisms/modals/EIMS30120M/models';
import { StackWrapper } from '@/components/organisms/modals/EIMS30120M/styled';
import { TUserInfoModalProps } from '@/components/organisms/modals/EIMS30120M/types';
import FormModal from '@/components/organisms/modals/FormModal';

import { ChangePasswordRequestDto, UpdateUserRequestDto } from '@/apis/generated/data-contracts';
import { useChangeUserPassword, useGetUserByResourceId, useUpdateUser } from '@/apis/hooks/user.hooks';
import { Alert } from '@/utils/alert';
import { useAuth } from '@/utils/hooks/useAuth';

import { maxModalBodyHeight } from '@/constants/maxModalBodyHeight';
import { FormContainer, FormControlContainer } from '@/styled/components';
import { FormControlLabelWrapper } from '@/styled/form';

const resolverUserInfo = classValidatorResolver(UserModelUpdate);
const resolverPassword = classValidatorResolver(PasswordModel);

const UserInfoModal = ({ modalRef }: TUserInfoModalProps) => {
  const [isOpenChangePassword, setIsOpenChangePassword] = useState(false);
  const [open, setOpen] = useState<boolean>(false);
  const { user } = useAuth();
  const minWidthLabel = '160px';

  const { data: userInfoResponse, refetch } = useGetUserByResourceId({
    resourceId: user?.resourceId || 0,
    isEnabled: open,
  });

  const { mutate: changeUserPasswordMutate, isLoading: isLoadingChangePassword } = useChangeUserPassword({
    resourceId: user?.resourceId || 0,
  });

  const { mutate: updateUserMutate, isLoading: isLoadingUpdateUserInfo } = useUpdateUser({
    resourceId: user?.resourceId || 0,
  });

  const {
    control: controlUserInfo,
    handleSubmit: handleSubmitUserInfo,
    formState: { errors: errorsUserInfo, isDirty },
    reset: resetUserInfo,
  } = useForm({ resolver: resolverUserInfo, values: (userInfoResponse || {}) as UserModelUpdate });

  const {
    control: controlChangePassword,
    handleSubmit: handleSubmitPass,
    formState: { errors: errorsPassword, isDirty: isDirtyPassword },
    reset: resetPassword,
  } = useForm({
    resolver: resolverPassword,
    defaultValues: {
      currentPassword: '',
      password: '',
      confirmPassword: '',
      phoneNumber: userInfoResponse?.phoneNumber,
      id: userInfoResponse?.id,
      name: userInfoResponse?.name,
    },
  });

  const onVisibleModal = (isOpen: boolean) => {
    if (isLoadingChangePassword || isLoadingUpdateUserInfo) return;

    setIsOpenChangePassword(false);
    resetUserInfo();
    resetPassword();
    if (isOpen) {
      refetch();
    }

    setOpen(isOpen);
  };

  const onSubmitForm = (values: UserModelUpdate) => {
    const payload: UpdateUserRequestDto = {
      email: values.email,
      role: values.role,
      contactNumber: values.contactNumber,
      phoneNumber: values.phoneNumber,
      companyName: values.companyName,
      partName: values.partName,
      positionName: values.positionName,
      inUse: values.inUse,
      isLocked: values.isLocked,
      name: values.name,
    };
    updateUserMutate(payload, {
      onSuccess: () => {
        Alert('Update user successfully', 'Info');
        onVisibleModal(false);
        modalRef?.current?.hide();
      },
      onError: (error) => {
        Alert(error.message || 'Something went wrong', 'Severe');
      },
    });
  };

  const onSubmitChangePassword = (values: PasswordModel) => {
    const payload: ChangePasswordRequestDto = {
      newPassword: values.password,
      currentPassword: values.currentPassword,
    };

    changeUserPasswordMutate(payload, {
      onSuccess: () => {
        Alert('Change password successfully', 'Info');
        setIsOpenChangePassword(false);
        resetPassword();
      },
      onError: (error) => {
        Alert(error.message || 'Something went wrong', 'Severe');
      },
    });
  };

  return (
    <FormModal
      open={open}
      ref={modalRef}
      title="사용자 정보"
      size="l"
      toggleOpen={onVisibleModal}
    >
      <FormContainer
        columns={1}
        maxHeight={maxModalBodyHeight}
        overflow="auto"
      >
        <FormControlContainer>
          <FormControlLabelWrapper>
            <LabelField
              label="사용자 ID"
              required
              sx={{ minWidth: minWidthLabel }}
            />
            <StackWrapper>
              <TextField
                value={userInfoResponse?.id || ''}
                size="small"
                sx={{ width: '100%' }}
                placeholder="아이디 입력"
                required
                InputProps={{ readOnly: true }}
                hiddenLabel
              />
            </StackWrapper>
          </FormControlLabelWrapper>
        </FormControlContainer>

        <FormControlContainer>
          <FormControlLabelWrapper>
            <LabelField
              label="사용자 유형"
              required
              sx={{ minWidth: minWidthLabel }}
            />
            <StackWrapper>
              <Typography>{roleOptions?.find((item) => item.value === userInfoResponse?.role)?.label || ''}</Typography>
            </StackWrapper>
          </FormControlLabelWrapper>
        </FormControlContainer>

        {!isOpenChangePassword && (
          <FormControlContainer>
            <FormControlLabelWrapper>
              <LabelField
                label="비밀번호"
                required
                sx={{ minWidth: minWidthLabel }}
              />
              <StackWrapper>
                <Button
                  variant="outlined"
                  color="secondary"
                  onClick={() => setIsOpenChangePassword(true)}
                >
                  비밀번호 변경
                </Button>
              </StackWrapper>
            </FormControlLabelWrapper>
          </FormControlContainer>
        )}

        {isOpenChangePassword && (
          <>
            <FormControlContainer>
              <Controller
                name="currentPassword"
                control={controlChangePassword}
                render={({ field: { onChange, value } }) => (
                  <TextFieldControlLabel
                    label="비밀번호"
                    value={value}
                    onChange={onChange}
                    placeholder="현재 비밀번호"
                    type="password"
                    required
                    errorMessage={(errorsPassword?.currentPassword?.message as string) || ''}
                    controlSx={{ paddingY: 3 }}
                    maxLength={100}
                    labelSx={{ minWidth: minWidthLabel }}
                  />
                )}
              />
            </FormControlContainer>

            <FormControlContainer>
              <Controller
                name="password"
                control={controlChangePassword}
                render={({ field: { onChange, value } }) => (
                  <TextFieldControlLabel
                    label="새 비밀번호"
                    value={value}
                    onChange={onChange}
                    placeholder="비밀번호 입력"
                    type="password"
                    errorMessage={(errorsPassword?.password?.message as string) || ''}
                    required
                    controlSx={{ paddingY: 3 }}
                    maxLength={100}
                    labelSx={{ minWidth: minWidthLabel }}
                  />
                )}
              />
            </FormControlContainer>

            <FormControlContainer>
              <Controller
                name="confirmPassword"
                control={controlChangePassword}
                render={({ field: { onChange, value } }) => (
                  <Stack
                    spacing={2}
                    alignItems={'flex-start'}
                    paddingRight={3}
                  >
                    <TextFieldControlLabel
                      label="비밀번호 확인"
                      value={value}
                      onChange={onChange}
                      placeholder="비밀번호 확인"
                      type="password"
                      errorMessage={(errorsPassword.confirmPassword?.message as string) || ''}
                      required
                      controlSx={{ paddingRight: 0, paddingY: 3 }}
                      sx={{ flexGrow: 1 }}
                      maxLength={100}
                      labelSx={{ minWidth: minWidthLabel }}
                    />

                    <Stack
                      alignItems={'center'}
                      paddingTop={3}
                    >
                      <Button
                        color="secondary"
                        variant="outlined"
                        onClick={handleSubmitPass(onSubmitChangePassword)}
                        disabled={isLoadingChangePassword || !isDirtyPassword}
                      >
                        변경하기
                      </Button>
                    </Stack>
                  </Stack>
                )}
              />
            </FormControlContainer>
          </>
        )}

        <FormControlContainer>
          <Controller
            name="name"
            control={controlUserInfo}
            render={({ field: { onChange, value } }) => (
              <TextFieldControlLabel
                label="사용자명"
                value={value || ''}
                onChange={onChange}
                placeholder={'사용자명 입력'}
                errorMessage={errorsUserInfo.name?.message as string}
                controlSx={{ paddingY: '6px' }}
                required
                maxLength={100}
                labelSx={{ minWidth: minWidthLabel }}
              />
            )}
          />
        </FormControlContainer>

        <FormControlContainer>
          <Controller
            name="email"
            control={controlUserInfo}
            render={({ field: { onChange, value } }) => (
              <TextFieldControlLabel
                label="이메일"
                value={value || ''}
                onChange={onChange}
                placeholder="이메일 형식으로 입력"
                errorMessage={errorsUserInfo.email?.message as string}
                controlSx={{ paddingY: 3 }}
                required
                maxLength={50}
                labelSx={{ minWidth: minWidthLabel }}
              />
            )}
          />
        </FormControlContainer>

        <FormControlContainer>
          <Controller
            name="contactNumber"
            control={controlUserInfo}
            render={({ field: { onChange, value } }) => (
              <TextFieldControlLabel
                label="연락처"
                value={value || ''}
                onChange={onChange}
                placeholder="숫자로 입력"
                errorMessage={(errorsUserInfo.contactNumber?.message as string) || ''}
                controlSx={{ paddingY: 3 }}
                maxLength={100}
                labelSx={{ minWidth: minWidthLabel }}
              />
            )}
          />
        </FormControlContainer>

        <FormControlContainer>
          <Controller
            name="phoneNumber"
            control={controlUserInfo}
            render={({ field: { onChange, value } }) => (
              <TextFieldControlLabel
                label="휴대폰번호"
                value={value || ''}
                onChange={onChange}
                placeholder="숫자로 입력"
                errorMessage={(errorsUserInfo.phoneNumber?.message as string) || ''}
                controlSx={{ paddingY: 3 }}
                maxLength={100}
                labelSx={{ minWidth: minWidthLabel }}
              />
            )}
          />
        </FormControlContainer>

        <FormControlContainer>
          <Controller
            name="companyName"
            control={controlUserInfo}
            render={({ field: { onChange, value } }) => (
              <TextFieldControlLabel
                label="회사명"
                value={value || ''}
                onChange={onChange}
                placeholder="회사명 입력"
                errorMessage={(errorsUserInfo.companyName?.message as string) || ''}
                controlSx={{ paddingY: 3 }}
                maxLength={100}
                labelSx={{ minWidth: minWidthLabel }}
              />
            )}
          />
        </FormControlContainer>

        <FormControlContainer>
          <FormControlLabelWrapper>
            <LabelField
              sx={{ minWidth: minWidthLabel }}
              label="부서명/직책"
            />
            <StackWrapper spacing={2}>
              <Controller
                name="partName"
                control={controlUserInfo}
                render={({ field: { onChange, value } }) => (
                  <Stack
                    alignItems={'center'}
                    flexGrow={1}
                  >
                    <Tooltip
                      title={errorsUserInfo.partName?.message}
                      disableFocusListener
                      disableTouchListener
                      disableInteractive
                      disableHoverListener={false}
                    >
                      <TextField
                        size="small"
                        onChange={onChange}
                        value={value || ''}
                        placeholder="부서명 입력"
                        sx={{ width: '100%' }}
                        inputProps={{ maxLength: 100 }}
                        error={!!errorsUserInfo.partName?.message}
                      />
                    </Tooltip>
                  </Stack>
                )}
              />

              <Controller
                name="positionName"
                control={controlUserInfo}
                render={({ field: { onChange, value } }) => (
                  <Stack
                    alignItems={'center'}
                    flexGrow={1}
                  >
                    <Tooltip
                      title={errorsUserInfo.positionName?.message}
                      disableFocusListener
                      disableTouchListener
                      disableInteractive
                      disableHoverListener={false}
                    >
                      <TextField
                        size="small"
                        onChange={onChange}
                        value={value || ''}
                        placeholder="직책 입력"
                        sx={{ width: '100%' }}
                        inputProps={{ maxLength: 100 }}
                        error={!!errorsUserInfo.positionName?.message}
                      />
                    </Tooltip>
                  </Stack>
                )}
              />
            </StackWrapper>
          </FormControlLabelWrapper>
        </FormControlContainer>
      </FormContainer>

      <Stack
        display="flex"
        justifyContent="flex-end"
        marginTop={5}
        gap={3}
      >
        <Button
          variant="text"
          color="secondary"
          onClick={() => {
            onVisibleModal(false);
            modalRef?.current?.hide();
          }}
          disabled={isLoadingUpdateUserInfo}
        >
          취소
        </Button>
        <Button
          onClick={handleSubmitUserInfo(onSubmitForm)}
          disabled={isLoadingUpdateUserInfo || !isDirty}
        >
          저장
        </Button>
      </Stack>
    </FormModal>
  );
};

export default UserInfoModal;
