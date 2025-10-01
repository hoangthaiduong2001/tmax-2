import { useState } from 'react';

import { Button } from '@mui/material';

import SearchInputBaseDropdownControl from '@/components/molecules/formControls/SearchInputBaseDropdownControl';

import { conditionOptions, defaultCondition } from '@/pages/user-manage/EIMS90101P/const';
import { UserLoginHistoryFilterRequest } from '@/pages/user-manage/EIMS90101P/types';

import { FilterFormActions, FormContainer, FormControlContainer, StyledPageContentSection } from '@/styled/components';
import { TFilterCondition } from '@/types/common';

type FilterProps = {
  onChange: (formValue: UserLoginHistoryFilterRequest) => void;
};

const UserLoginHistorySearchForm = ({ onChange }: FilterProps) => {
  const [filterCondition, setFilterCondition] = useState<TFilterCondition>(defaultCondition);

  const onSubmitForm = () => {
    onChange({ [filterCondition.key]: filterCondition.value });
  };

  const onChangeCondition = (condition: TFilterCondition) => {
    setFilterCondition(condition);
  };

  const onResetForm = () => {
    setFilterCondition(defaultCondition);
    onChange({ [defaultCondition.key]: defaultCondition.value });
  };

  return (
    <StyledPageContentSection>
      <FormContainer columns={1}>
        {/* Condition Dropdown */}
        <FormControlContainer>
          <SearchInputBaseDropdownControl
            options={conditionOptions}
            label="조회조건"
            condition={filterCondition}
            onChange={onChangeCondition}
          />
        </FormControlContainer>
      </FormContainer>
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
          onClick={onSubmitForm}
          size="medium"
          className="pageSearchButton"
        >
          검색
        </Button>
      </FilterFormActions>
    </StyledPageContentSection>
  );
};

export default UserLoginHistorySearchForm;
