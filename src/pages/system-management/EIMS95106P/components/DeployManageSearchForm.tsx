import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';

import { Button } from '@mui/material';

import RadioGroupControlLabel from '@/components/molecules/formControls/RadioGroupControlLabel';
import SearchInputBaseDropdownControl from '@/components/molecules/formControls/SearchInputBaseDropdownControl';

import {
  conditionOptions,
  defaultConditionOptions,
  filterDefaultValues,
  typeOptions,
} from '@/pages/system-management/EIMS95106P/const';
import { DeployManagerFormType, FilterProps } from '@/pages/system-management/EIMS95106P/types';
import { convertBooleanToString, isBoolean } from '@/utils/helpers/format';

import { booleanStringOptions } from '@/constants/common';
import { BooleanString } from '@/constants/enum';
import { dropdownSize } from '@/constants/theme';
import { FilterFormActions, FormContainer, FormControlContainer, StyledPageContentSection } from '@/styled/components';
import { TFilterCondition } from '@/types/common';

const DeploySearchForm = ({ onChange, defaultConditions }: FilterProps) => {
  const [filterCondition, setFilterCondition] = useState<TFilterCondition>(defaultConditionOptions);

  const { control, handleSubmit, reset } = useForm<DeployManagerFormType>({
    defaultValues: filterDefaultValues,
    mode: 'onChange',
  });

  const onChangeCondition = (condition: TFilterCondition) => {
    setFilterCondition(condition);
  };

  const onSubmitForm = (values: DeployManagerFormType) => {
    const { key, value } = filterCondition;

    onChange({ [key]: value, ...values });
  };

  const onResetForm = () => {
    reset(filterDefaultValues);
    setFilterCondition(defaultConditionOptions);
    onChange(filterDefaultValues);
  };

  useEffect(() => {
    if (defaultConditions) {
      const { inUse, types } = defaultConditions;
      reset({
        inUse: isBoolean(inUse) ? convertBooleanToString(inUse) : BooleanString.TRUE,
        types: types || '',
      });
      const filterOptionValues = conditionOptions.map((option) => option.value);
      for (const [key, value] of Object.entries(defaultConditions)) {
        if (filterOptionValues.includes(key)) {
          setFilterCondition({ key: key, value: value as string });
          break;
        }
      }
    }
  }, []);

  return (
    <StyledPageContentSection>
      <FormContainer>
        {/* Category Type */}
        <FormControlContainer span={2}>
          <Controller
            name="types"
            control={control}
            render={({ field: { onChange, value } }) => (
              <RadioGroupControlLabel
                label="유형"
                options={typeOptions}
                value={value as string}
                onChange={onChange}
              />
            )}
          />
        </FormControlContainer>
        {/* Condition Dropdown */}
        <FormControlContainer>
          <SearchInputBaseDropdownControl
            options={conditionOptions}
            label="조회조건"
            condition={filterCondition}
            onChange={onChangeCondition}
            selectSx={{ width: dropdownSize.small }}
          />
        </FormControlContainer>

        {/* InUse */}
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
              />
            )}
          />
        </FormControlContainer>
      </FormContainer>

      {/* button */}
      <FilterFormActions>
        <Button
          variant="text"
          color="secondary"
          onClick={onResetForm}
        >
          초기화
        </Button>
        <Button
          variant="contained"
          onClick={handleSubmit(onSubmitForm)}
          size="medium"
          className="pageSearchButton"
        >
          검색
        </Button>
      </FilterFormActions>
    </StyledPageContentSection>
  );
};

export default DeploySearchForm;
