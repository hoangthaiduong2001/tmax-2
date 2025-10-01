import { useState } from 'react';

import { Box } from '@mui/material';

import SearchDateRangeControl from '@/components/molecules/formControls/SearchDateRangeControlLabel';
import SearchInputBaseDropdownControl from '@/components/molecules/formControls/SearchInputBaseDropdownControl';
import {
  commonMessageFilterDefaultValues,
  defaultConditionOptionsSearch,
  TDateRange,
} from '@/components/organisms/modals/EIMS30103M/const';

import { convertToFullDate } from '@/utils/helpers/date';

import { nameIdUserSearchOptions } from '@/constants/common';
import { FormContainer, FormControlContainer } from '@/styled/components';
import { DateRangeType, TFilterCondition } from '@/types/common';

const MessageSearchForm = () => {
  const [dateRange, setDateRange] = useState<TDateRange>(commonMessageFilterDefaultValues);
  const [filterCondition, setFilterCondition] = useState<TFilterCondition>(defaultConditionOptionsSearch);

  const onChangeCondition = (condition: TFilterCondition) => {
    setFilterCondition(condition);
  };

  const onDateRangeChange = (dateRange: DateRangeType) => {
    const { startDate, endDate } = dateRange;

    setDateRange({
      fromDate: convertToFullDate(startDate),
      toDate: convertToFullDate(endDate),
    });
  };

  // const handleSubmit = (data: TFilterMessageForm) => {
  //   console.log('data', { ...filterCondition, ...dateRange });
  // };

  return (
    <Box>
      <FormContainer columns={1}>
        <FormControlContainer>
          <SearchInputBaseDropdownControl
            labelSx={{
              minWidth: '120px',
            }}
            options={nameIdUserSearchOptions}
            label="조회조건"
            condition={filterCondition}
            onChange={onChangeCondition}
          />
        </FormControlContainer>
        <FormControlContainer>
          <SearchDateRangeControl
            labelSx={{
              minWidth: '120px',
            }}
            label="조회기간"
            onChange={onDateRangeChange}
            value={{ startDate: dateRange.fromDate, endDate: dateRange.toDate }}
          />
        </FormControlContainer>
      </FormContainer>
    </Box>
  );
};

export default MessageSearchForm;
