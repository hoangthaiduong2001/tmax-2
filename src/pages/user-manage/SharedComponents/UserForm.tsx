import { useState } from 'react';
import { Control, Controller, FieldErrors } from 'react-hook-form';

import { Button, Stack, TextField, Typography } from '@mui/material';

import LabelField from '@/components/atoms/label';
import RadioGroupControlLabel from '@/components/molecules/formControls/RadioGroupControlLabel';
import SelectControlLabel from '@/components/molecules/formControls/SelectControlLabel';
import TextFieldControlLabel from '@/components/molecules/formControls/TextFieldControlLabel';

import { userTypesOptions } from '@/pages/user-manage/EIMS90102P/const';
import { UserModel } from '@/pages/user-manage/EIMS90102P/models';

import { booleanStringOptions } from '@/constants/common';
import { FormContainer, FormControlContainer, StyledPageContentSection } from '@/styled/components';
import { ControlWrapper, FormControlLabelWrapper } from '@/styled/form';

const UserForm = ({
  isEdit,
  control,
  errors,
}: {
  isEdit?: boolean;
  control: Control<UserModel>;
  errors: FieldErrors<UserModel>;
}) => {
  const [isDisablePasswordField, setIsDisablePasswordField] = useState<boolean>(true);

  return (
    <>
      <StyledPageContentSection>
        <Typography variant="contentTitle">기본 정보</Typography>
        <FormContainer
          columns={2}
          marginTop={4}
        >
          <FormControlContainer>
            <Controller
              name="id"
              control={control}
              render={({ field: { onChange, value } }) => (
                <TextFieldControlLabel
                  label="사용자 ID"
                  value={value}
                  onChange={onChange}
                  placeholder="최소 4자리 입력(50자 이내)"
                  required
                  errorMessage={(errors?.id?.message as string) || ''}
                  showErrorUnderField
                  autoComplete="off"
                  disabled={isEdit}
                  maxLength={50}
                />
              )}
            />
          </FormControlContainer>
          <FormControlContainer>
            <Controller
              name="role"
              control={control}
              render={({ field: { onChange, value } }) => (
                <SelectControlLabel
                  label="사용자 유형"
                  options={userTypesOptions}
                  value={value}
                  onChange={onChange}
                  required
                  errorMessage={(errors?.role?.message as string) || ''}
                />
              )}
            />
          </FormControlContainer>
          <FormControlContainer>
            <Controller
              name="password"
              control={control}
              render={({ field: { onChange, value } }) => (
                <TextFieldControlLabel
                  label="비밀번호"
                  value={value}
                  onChange={onChange}
                  placeholder="영문/숫자/특수문자 조합 8자리 이상(100자 이내)"
                  required
                  errorMessage={(errors?.password?.message as string) || ''}
                  showErrorUnderField
                  type="password"
                  autoComplete="new-password"
                  disabled={isEdit && isDisablePasswordField}
                  maxLength={100}
                />
              )}
            />
          </FormControlContainer>
          <FormControlContainer>
            <Controller
              name="confirmPassword"
              control={control}
              render={({ field: { onChange, value } }) =>
                !isEdit ? (
                  <TextFieldControlLabel
                    label="비밀번호 확인"
                    value={value}
                    onChange={onChange}
                    placeholder="영문/숫자/특수문자 조합 8자리 이상(100자 이내)"
                    required
                    errorMessage={(errors?.confirmPassword?.message as string) || ''}
                    showErrorUnderField
                    maxLength={100}
                    type="password"
                    autoComplete="new-password"
                  />
                ) : (
                  <Stack alignItems="center">
                    <TextFieldControlLabel
                      label="비밀번호 확인"
                      value={value}
                      onChange={onChange}
                      placeholder="영문/숫자/특수문자 조합 8자리 이상(100자 이내)"
                      required
                      errorMessage={(errors?.confirmPassword?.message as string) || ''}
                      showErrorUnderField
                      type="password"
                      autoComplete="new-password"
                      maxLength={100}
                      disabled={isEdit && isDisablePasswordField}
                      sx={{ flex: 1 }}
                    />
                    <Button
                      sx={{ marginRight: 3 }}
                      variant="outlined"
                      color="secondary"
                      onClick={() => setIsDisablePasswordField(false)}
                    >
                      비밀번호 변경
                    </Button>
                  </Stack>
                )
              }
            />
          </FormControlContainer>
          <FormControlContainer>
            <Controller
              name="name"
              control={control}
              render={({ field: { onChange, value } }) => (
                <TextFieldControlLabel
                  label="사용자명"
                  value={value}
                  onChange={onChange}
                  placeholder="사용자명 입력(100자 이내)"
                  showErrorUnderField
                  maxLength={100}
                  required
                  errorMessage={(errors?.name?.message as string) || ''}
                />
              )}
            />
          </FormControlContainer>
          <FormControlContainer>
            <Controller
              name="email"
              control={control}
              render={({ field: { onChange, value } }) => (
                <TextFieldControlLabel
                  label="이메일"
                  value={value}
                  onChange={onChange}
                  placeholder="이메일 형식으로 입력(50자 이내)"
                  showErrorUnderField
                  maxLength={50}
                  required
                  errorMessage={errors.email?.message}
                />
              )}
            />
          </FormControlContainer>
          <FormControlContainer>
            <Controller
              name="contactNumber"
              control={control}
              render={({ field: { onChange, value } }) => (
                <TextFieldControlLabel
                  label="연락처"
                  maxLength={100}
                  value={value}
                  onChange={onChange}
                  placeholder="숫자로 입력(100자 이내)"
                />
              )}
            />
          </FormControlContainer>
          <FormControlContainer>
            <Controller
              name="phoneNumber"
              control={control}
              render={({ field: { onChange, value } }) => (
                <TextFieldControlLabel
                  label="휴대폰 번호"
                  maxLength={100}
                  value={value}
                  onChange={onChange}
                  placeholder="숫자로 입력(100자 이내)"
                  showErrorUnderField
                  errorMessage={(errors?.phoneNumber?.message as string) || ''}
                />
              )}
            />
          </FormControlContainer>
          <FormControlContainer>
            <Controller
              name="companyName"
              control={control}
              render={({ field: { onChange, value } }) => (
                <TextFieldControlLabel
                  label="회사명"
                  value={value}
                  maxLength={100}
                  onChange={onChange}
                  placeholder="회사명 입력(100자 이내)"
                  errorMessage={(errors?.companyName?.message as string) || ''}
                />
              )}
            />
          </FormControlContainer>
          <FormControlContainer>
            <FormControlLabelWrapper>
              <LabelField label="부서명/직책" />
              <ControlWrapper sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 2 }}>
                <Controller
                  name="partName"
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <TextField
                      type="text"
                      size="small"
                      onChange={onChange}
                      value={value}
                      placeholder="부서명 입력(100자 이내)"
                      hiddenLabel
                      inputProps={{ maxLength: 100 }}
                    />
                  )}
                />
                <Controller
                  name="positionName"
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <TextField
                      type="text"
                      size="small"
                      onChange={onChange}
                      value={value}
                      placeholder="직책 입력(100자 이내)"
                      inputProps={{ maxLength: 100 }}
                      hiddenLabel
                    />
                  )}
                />
              </ControlWrapper>
            </FormControlLabelWrapper>
          </FormControlContainer>
        </FormContainer>
      </StyledPageContentSection>

      {/* Account Information */}
      <StyledPageContentSection marginTop>
        <Typography variant="contentTitle">계정 정보</Typography>
        <FormContainer
          columns={2}
          marginTop={4}
        >
          <FormControlContainer>
            <Controller
              name="inUse"
              control={control}
              render={({ field: { onChange, value } }) => (
                <RadioGroupControlLabel
                  label="사용여부"
                  options={booleanStringOptions}
                  value={value}
                  onChange={onChange}
                  required
                />
              )}
            />
          </FormControlContainer>
          <FormControlContainer>
            <Controller
              name="isLocked"
              control={control}
              render={({ field: { onChange, value } }) => (
                <RadioGroupControlLabel
                  label="잠금여부"
                  options={booleanStringOptions}
                  value={value}
                  onChange={onChange}
                  required
                />
              )}
            />
          </FormControlContainer>
        </FormContainer>
      </StyledPageContentSection>
    </>
  );
};

export default UserForm;
