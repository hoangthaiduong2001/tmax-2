import { useState } from 'react';

import { Button, Stack } from '@mui/material';

import SearchInputBaseDropdownControl from '@/components/molecules/formControls/SearchInputBaseDropdownControl';
import { conditionOptions, searchMetaFormConditionDefaultValue } from '@/components/organisms/modals/EIMS30101M/const';
import { SearchMetaDataType } from '@/components/organisms/modals/EIMS30101M/type';

import { componentSize } from '@/constants/theme';
import { FormContainer, FormControlContainer } from '@/styled/components';
import { TFilterCondition } from '@/types/common';

type FilterProps = {
  onChange: (formValue: SearchMetaDataType) => void;
};

const SearchMetaDataForm = ({ onChange }: FilterProps) => {
  const [filterCondition, setFilterCondition] = useState<TFilterCondition>(searchMetaFormConditionDefaultValue);

  const onChangeCondition = (condition: TFilterCondition) => {
    setFilterCondition(condition);
  };

  const onSubmitForm = () => {
    const { key, value } = filterCondition;
    onChange({ searchOption: key, keyword: value });
  };

  return (
    <FormContainer
      columns={1}
      marginBottom={5}
    >
      <FormControlContainer bgcolor={(theme) => theme.palette.neutralLight[50]}>
        <Stack
          alignItems="center"
          sx={{ padding: 3 }}
        >
          <SearchInputBaseDropdownControl
            sx={{ width: '100%' }}
            options={conditionOptions}
            isShowLabel={false}
            placeholder="검색어 3글자 이상"
            condition={filterCondition}
            onChange={onChangeCondition}
            selectSx={{ width: componentSize.dropdownSearchModal }}
          />
          <Button
            onClick={onSubmitForm}
            sx={{ width: componentSize.buttonSearchModal }}
          >
            검색
          </Button>
        </Stack>
      </FormControlContainer>
    </FormContainer>
  );
};
export default SearchMetaDataForm;
