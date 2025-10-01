import { useEffect, useState } from 'react';

import { Button } from '@mui/material';

import RadioGroupControlLabel from '@/components/molecules/formControls/RadioGroupControlLabel';
import SearchInputBaseDropdownControl from '@/components/molecules/formControls/SearchInputBaseDropdownControl';

import {
  commonCodeDefaultCondition,
  searchInputDropdownOptions,
} from '@/pages/foundation-data-manage/EIMS95101P/constants';
import { CommonCodeSearchFormProps } from '@/pages/foundation-data-manage/EIMS95101P/type';
import { convertBooleanString } from '@/utils/helpers/format';

import { booleanStringOptions } from '@/constants/common';
import { dropdownSize } from '@/constants/theme';
import { FilterFormActions, FormContainer, FormControlContainer, StyledPageContentSection } from '@/styled/components';
import { TFilterCondition } from '@/types/common';

const CommonCodeSearchForm = ({ onSubmitForm, defaultConditions }: CommonCodeSearchFormProps) => {
  const [filterCondition, setFilterCondition] = useState<TFilterCondition>(commonCodeDefaultCondition);
  const [isUse, setIsUse] = useState<string>('true');

  const onChangeCondition = (condition: TFilterCondition) => {
    setFilterCondition(condition);
  };

  const onChangeIsUse = (use: string) => {
    setIsUse(use);
  };

  const resetForm = () => {
    setFilterCondition(commonCodeDefaultCondition);
    setIsUse('true');
    onSubmitForm({ [commonCodeDefaultCondition.key]: commonCodeDefaultCondition.value, inUse: true });
  };

  const submitForm = () => {
    onSubmitForm({ [filterCondition.key]: filterCondition.value, inUse: convertBooleanString(isUse) });
  };

  useEffect(() => {
    if (defaultConditions) {
      setIsUse(String(defaultConditions.inUse));
      for (const [key, value] of Object.entries(defaultConditions)) {
        if (['name', 'creator', 'code'].includes(key)) {
          setFilterCondition({ key: key, value: value as string });
          break;
        }
      }
    }
  }, []);

  return (
    <StyledPageContentSection>
      <FormContainer columns={2}>
        <FormControlContainer>
          <SearchInputBaseDropdownControl
            options={searchInputDropdownOptions}
            label="조회조건"
            condition={filterCondition}
            onChange={onChangeCondition}
            selectSx={{ width: dropdownSize.medium }}
          />
        </FormControlContainer>
        <FormControlContainer>
          <RadioGroupControlLabel
            label="사용여부"
            options={booleanStringOptions}
            value={isUse}
            onChange={onChangeIsUse}
          />
        </FormControlContainer>
      </FormContainer>
      <FilterFormActions>
        <Button
          variant="text"
          color="secondary"
          onClick={resetForm}
        >
          초기화
        </Button>
        <Button
          variant="contained"
          onClick={submitForm}
          size="medium"
          className="pageSearchButton"
        >
          검색
        </Button>
      </FilterFormActions>
    </StyledPageContentSection>
  );
};

export default CommonCodeSearchForm;
