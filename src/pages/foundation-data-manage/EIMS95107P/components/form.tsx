import { Controller } from 'react-hook-form';
import { useParams } from 'react-router-dom';

import { Typography } from '@mui/material';

import RadioGroupControlLabel from '@/components/molecules/formControls/RadioGroupControlLabel';
import TextFieldControlLabel from '@/components/molecules/formControls/TextFieldControlLabel';

import { FormCommonCodeProps } from '@/pages/foundation-data-manage/EIMS95107P/const';

import { BooleanString } from '@/constants/enum';
import { FormContainer, FormControlContainer, StyledPageContentSection } from '@/styled/components';
import { IOption } from '@/types/common';

const FormCommonCode = ({ formControlCommonCode, isBaseCommonCode }: FormCommonCodeProps) => {
  const { id } = useParams();
  const {
    control: controlDefaultForm,
    formState: { errors },
  } = formControlCommonCode;

  const booleanStringOptions: IOption<string>[] = [
    {
      label: '사용',
      value: BooleanString.TRUE,
      disabled: isBaseCommonCode,
    },
    {
      label: '미사용',
      value: BooleanString.FALSE,
      disabled: isBaseCommonCode,
    },
  ];

  return (
    <StyledPageContentSection>
      <Typography variant="contentTitle">기본 정보</Typography>
      <FormContainer
        columns={2}
        marginTop={5}
      >
        <FormControlContainer>
          <Controller
            name="code"
            control={controlDefaultForm}
            render={({ field: { onChange, value } }) => (
              <TextFieldControlLabel
                label="공통코드 ID"
                onChange={onChange}
                value={value}
                required
                errorMessage={(errors.code?.message as string) || ''}
                placeholder="공통코드 ID 입력(50자 이내)"
                maxLength={50}
                disabled={!!id}
              />
            )}
          />
        </FormControlContainer>
        <FormControlContainer>
          <Controller
            name="name"
            control={controlDefaultForm}
            render={({ field: { onChange, value } }) => (
              <TextFieldControlLabel
                label="공통코드명"
                onChange={onChange}
                value={value}
                errorMessage={(errors.name?.message as string) || ''}
                required
                placeholder="공통코드명 입력(100자 이내)"
                maxLength={100}
                disabled={isBaseCommonCode}
              />
            )}
          />
        </FormControlContainer>
        <FormControlContainer>
          <Controller
            name="comments"
            control={controlDefaultForm}
            render={({ field: { onChange, value } }) => (
              <TextFieldControlLabel
                label="설명"
                onChange={onChange}
                value={value}
                errorMessage={(errors.comments?.message as string) || ''}
                placeholder="설명 입력(100자 이내)"
                maxLength={100}
              />
            )}
          />
        </FormControlContainer>
        <FormControlContainer>
          <Controller
            name="inUse"
            control={controlDefaultForm}
            render={({ field: { onChange, value } }) => (
              <RadioGroupControlLabel
                label="사용여부"
                options={booleanStringOptions}
                value={value?.toString()}
                onChange={onChange}
                required
              />
            )}
          />
        </FormControlContainer>
      </FormContainer>
    </StyledPageContentSection>
  );
};

export default FormCommonCode;
