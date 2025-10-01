import { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';

import { Button } from '@mui/material';

import RadioGroupControlLabel from '@/components/molecules/formControls/RadioGroupControlLabel';
import SelectControlLabel from '@/components/molecules/formControls/SelectControlLabel';
import { totalOptionValue } from '@/components/organisms/modals/EIMS30104M/constants';

import { MessageTypePageQueryDto } from '@/apis/generated/data-contracts';
import { filterDefaultValues } from '@/pages/foundation-data-manage/EIMS85101P/const';
import { TFilterSearchRequest } from '@/pages/foundation-data-manage/EIMS85101P/types';
import { convertBooleanToString, isBoolean } from '@/utils/helpers/format';
import { useGetOptionsByCommonCode } from '@/utils/hooks/useGetOptionsByCommonCode';

import { booleanStringOptions } from '@/constants/common';
import { BooleanString } from '@/constants/enum';
import { FilterFormActions, FormContainer, FormControlContainer, StyledPageContentSection } from '@/styled/components';
import { ECommonCodeByCode } from '@/types/common';

const FilterPanel = ({
  onChangeForm,
  defaultConditions,
}: {
  onChangeForm: (values: TFilterSearchRequest) => void;
  defaultConditions: MessageTypePageQueryDto;
}) => {
  const messageTypeOptions = useGetOptionsByCommonCode({
    code: ECommonCodeByCode.MESSAGE_TYPE,
    hasAllOption: true,
  });

  const { control, handleSubmit, reset } = useForm<TFilterSearchRequest>({
    defaultValues: filterDefaultValues,
  });

  const submitForm = (values: TFilterSearchRequest) => {
    onChangeForm(values);
  };

  const onResetForm = () => {
    reset(filterDefaultValues);
    onChangeForm(filterDefaultValues);
  };

  useEffect(() => {
    if (defaultConditions) {
      const inUseDefault = isBoolean(defaultConditions.inUse)
        ? convertBooleanToString(defaultConditions.inUse)
        : BooleanString.TRUE;
      reset({ inUse: inUseDefault, code: defaultConditions.code || totalOptionValue });
    }
  }, []);

  return (
    <StyledPageContentSection>
      <FormContainer columns={2}>
        <FormControlContainer>
          <Controller
            name="code"
            control={control}
            render={({ field: { onChange, value } }) => (
              <SelectControlLabel
                label="메시지 타입"
                options={messageTypeOptions}
                value={value || messageTypeOptions[0].value}
                onChange={onChange}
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
                value={value || booleanStringOptions[0].value}
                onChange={onChange}
              />
            )}
          />
        </FormControlContainer>
      </FormContainer>

      <FilterFormActions>
        <Button
          variant="text"
          color="secondary"
          onClick={onResetForm}
          size="small"
        >
          초기화
        </Button>
        <Button
          variant="contained"
          onClick={handleSubmit(submitForm)}
          size="medium"
          className="pageSearchButton"
        >
          검색
        </Button>
      </FilterFormActions>
    </StyledPageContentSection>
  );
};

export default FilterPanel;
