import { Controller } from 'react-hook-form';

import { Typography } from '@mui/material';

import RadioGroupControlLabel from '@/components/molecules/formControls/RadioGroupControlLabel';
import SelectControlLabel from '@/components/molecules/formControls/SelectControlLabel';
import TextFieldControlLabel from '@/components/molecules/formControls/TextFieldControlLabel';

import { StyledFormWrapper } from '@/pages/foundation-data-manage/EIMS85104P/styled';
import { IBasicInfoForm } from '@/pages/foundation-data-manage/shared/ExtendedInformation/type';

import { booleanStringOptions } from '@/constants/common';
import { FormContainer, FormControlContainer, StyledPageContentSection } from '@/styled/components';

const BasicInfoForm = ({ control, errors, messageTypeList }: IBasicInfoForm) => {
  return (
    <StyledPageContentSection>
      <Typography variant="contentTitle">기본 정보</Typography>
      <StyledFormWrapper>
        <FormContainer>
          <FormControlContainer>
            {messageTypeList ? (
              <Controller
                name="messageType"
                control={control}
                render={({ field: { onChange, value } }) => (
                  <SelectControlLabel
                    label="메시지 타입"
                    options={messageTypeList}
                    value={value || ''}
                    onChange={onChange}
                    required
                    placeholder="전체"
                    errorMessage={errors.messageType?.message || ''}
                  />
                )}
              />
            ) : (
              <Controller
                name="messageTypeName"
                control={control}
                render={({ field: { onChange, value } }) => (
                  <TextFieldControlLabel
                    label="메시지 타입"
                    value={value || ''}
                    onChange={onChange}
                    required
                    disabled
                  />
                )}
              />
            )}
          </FormControlContainer>
          <FormControlContainer>
            <Controller
              name="priority"
              control={control}
              render={({ field: { onChange, value } }) => (
                <TextFieldControlLabel
                  label="정렬순서"
                  value={value.toString()}
                  onChange={onChange}
                  placeholder="숫자 입력"
                  errorMessage={errors.priority?.message || ''}
                />
              )}
            />
          </FormControlContainer>
          <FormControlContainer>
            <Controller
              name="comments"
              control={control}
              render={({ field: { onChange, value } }) => (
                <TextFieldControlLabel
                  label="설명"
                  value={value}
                  onChange={onChange}
                  placeholder="설명 입력(100자 이내)"
                  errorMessage={errors.comments?.message || ''}
                  maxLength={100}
                />
              )}
            />
          </FormControlContainer>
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
                  errorMessage={errors.inUse?.message || ''}
                />
              )}
            />
          </FormControlContainer>
        </FormContainer>
      </StyledFormWrapper>
    </StyledPageContentSection>
  );
};

export default BasicInfoForm;
