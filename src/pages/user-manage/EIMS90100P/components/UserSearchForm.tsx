import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';

import { Button } from '@mui/material';
import { isBoolean } from 'class-validator';

import RadioGroupControlLabel from '@/components/molecules/formControls/RadioGroupControlLabel';
import SearchInputBaseDropdownControl from '@/components/molecules/formControls/SearchInputBaseDropdownControl';

import {
  conditionOptions,
  userFormDefaultCondition,
  userLockedOptions,
  userRoleOptions,
} from '@/pages/user-manage/EIMS90100P/const';
import { UserFilterFormType } from '@/pages/user-manage/EIMS90100P/types';
import { convertBooleanToString } from '@/utils/helpers/format';

import { FilterFormActions, FormContainer, FormControlContainer, StyledPageContentSection } from '@/styled/components';
import { TFilterCondition } from '@/types/common';

const searchDefaultValues: UserFilterFormType = {
  isLocked: 'ALL',
  role: 'ALL',
};

type FilterProps = {
  onChange: (formValue: UserFilterFormType) => void;
  defaultConditions: UserFilterFormType;
};

const UserSearchForm = ({ onChange, defaultConditions }: FilterProps) => {
  const { control, handleSubmit, reset } = useForm<UserFilterFormType>({
    defaultValues: searchDefaultValues,
  });

  const [filterCondition, setFilterCondition] = useState<TFilterCondition>(userFormDefaultCondition);

  const onSubmitForm = (formValues: UserFilterFormType) => {
    const { key, value } = filterCondition;
    onChange({ ...formValues, [key]: value });
  };

  const onChangeCondition = (condition: TFilterCondition) => {
    setFilterCondition(condition);
  };

  const onResetForm = () => {
    setFilterCondition(userFormDefaultCondition);
    reset(searchDefaultValues);

    onChange({ ...searchDefaultValues, [userFormDefaultCondition.key]: userFormDefaultCondition.value });
  };

  useEffect(() => {
    if (defaultConditions) {
      const isLockDefault = isBoolean(defaultConditions.isLocked)
        ? convertBooleanToString(defaultConditions.isLocked)
        : 'ALL';
      reset({ isLocked: isLockDefault, role: defaultConditions.role || 'ALL' });
      for (const [key, value] of Object.entries(defaultConditions)) {
        if (['name', 'id', 'partName'].includes(key)) {
          setFilterCondition({ key: key, value: value as string });
          break;
        }
      }
    }
  }, []);

  return (
    <StyledPageContentSection>
      <FormContainer columns={2}>
        {/* User Role */}
        <FormControlContainer>
          <Controller
            name="role"
            control={control}
            render={({ field: { onChange, value } }) => (
              <RadioGroupControlLabel
                label="권한"
                options={userRoleOptions}
                value={value}
                onChange={onChange}
              />
            )}
          />
        </FormControlContainer>
        {/* Is Locked */}
        <FormControlContainer>
          <Controller
            name="isLocked"
            control={control}
            render={({ field: { onChange, value } }) => (
              <RadioGroupControlLabel
                label="잠금여부"
                options={userLockedOptions}
                value={value}
                onChange={onChange}
              />
            )}
          />
        </FormControlContainer>
        {/* Condition Dropdown */}
        <FormControlContainer span={2}>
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

export default UserSearchForm;
