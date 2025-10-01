import { useEffect, useState } from 'react';

import { Button } from '@mui/material';

import SearchDateRangeControl from '@/components/molecules/formControls/SearchDateRangeControlLabel';
import SearchInputBaseDropdownControl from '@/components/molecules/formControls/SearchInputBaseDropdownControl';

import {
  conditionOptions,
  filterDefaultValues,
  metaSearchConditionOptionsDefault,
} from '@/pages/meta/EIMS80100P/const';
import { MetaFilterFormType } from '@/pages/meta/EIMS80100P/types';
import { convertToFullDate } from '@/utils/helpers/date';

import { FilterFormActions, FormContainer, FormControlContainer, StyledPageContentSection } from '@/styled/components';
import { DateRangeType, TFilterCondition } from '@/types/common';

type FilterProps = {
  onChange: (formValue: MetaFilterFormType) => void;
  defaultConditions: MetaFilterFormType;
};

const MetaSearchForm = ({ onChange, defaultConditions }: FilterProps) => {
  const [filter, setFilter] = useState<MetaFilterFormType>(filterDefaultValues);
  const [filterCondition, setFilterCondition] = useState<TFilterCondition>(metaSearchConditionOptionsDefault);

  const onChangeCondition = (condition: TFilterCondition) => {
    setFilterCondition(condition);
  };

  const onDateRangeChange = (dateRange: DateRangeType) => {
    const { startDate, endDate } = dateRange;

    setFilter((pre) => {
      return {
        ...pre,
        fromDate: convertToFullDate(startDate),
        toDate: convertToFullDate(endDate),
      };
    });
  };

  const onSubmitForm = () => {
    const { key, value } = filterCondition;
    onChange({ searchOption: key, keyword: value, fromDate: filter.fromDate, toDate: filter.toDate });
  };

  const onResetForm = () => {
    setFilter(filterDefaultValues);
    onChange(filterDefaultValues);
    setFilterCondition(metaSearchConditionOptionsDefault);
  };

  useEffect(() => {
    if (defaultConditions) {
      const key = defaultConditions.searchOption || filterDefaultValues.searchOption;
      const value = defaultConditions.keyword || filterDefaultValues.keyword;
      setFilterCondition({
        key,
        value,
      });
      setFilter(defaultConditions);
      onChange(defaultConditions);
    }
  }, []);

  return (
    <StyledPageContentSection>
      <FormContainer columns={1}>
        <FormControlContainer>
          <SearchInputBaseDropdownControl
            options={conditionOptions}
            label="조회조건"
            condition={filterCondition}
            onChange={onChangeCondition}
          />
        </FormControlContainer>

        <FormControlContainer>
          <SearchDateRangeControl
            label="조회기간"
            onChange={onDateRangeChange}
            value={{ startDate: filter.fromDate, endDate: filter.toDate }}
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

export default MetaSearchForm;
