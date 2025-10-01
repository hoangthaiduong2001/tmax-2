import { useEffect, useRef, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';

import { Button } from '@mui/material';

import CheckboxControlLabel from '@/components/molecules/formControls/CheckboxControlLabel';
import RadioGroupControlLabel from '@/components/molecules/formControls/RadioGroupControlLabel';
import SearchInputBaseDropdownControl from '@/components/molecules/formControls/SearchInputBaseDropdownControl';
import SearchInputWithModal from '@/components/molecules/formControls/SearchInputWithModal';
import SelectControlLabel from '@/components/molecules/formControls/SelectControlLabel';
import SearchSystemCodeModal from '@/components/organisms/modals/EIMS30100M';
import { ISearchSystemCode } from '@/components/organisms/modals/EIMS30100M/types';

import { SearchOptionEnum } from '@/apis/generated/data-contracts';
import { useGetBusinessSystemCode } from '@/apis/hooks/businessSystemCode.hooks';
import {
  conditionOptions,
  filterDefaultValues,
  filterPanelDefaultCondition,
  progressStatusOptions,
} from '@/pages/common-message/EIMS70100P/constants';
import { TFilterProps, TMessageFilterFormType } from '@/pages/common-message/EIMS70100P/types';
import { useGetOptionsByCommonCode } from '@/utils/hooks/useGetOptionsByCommonCode';

import { booleanStringOptions } from '@/constants/common';
import { FilterFormActions, FormContainer, FormControlContainer, StyledPageContentSection } from '@/styled/components';
import { ECommonCodeByCode, IDialogBaseRef, TFilterCondition } from '@/types/common';

const FilterPanel = ({ onChange }: TFilterProps) => {
  const [filterCondition, setFilterCondition] = useState<TFilterCondition>(filterPanelDefaultCondition);

  const systemCodeModalRef = useRef<IDialogBaseRef>(null);
  const [businessSystemCodeDesc, setBusinessSystemCodeDesc] =
    useState<string>('시스템 코드를 검색하면 코드가 입력됩니다.');

  const { watch, control, reset, getValues, setValue } = useForm<TMessageFilterFormType>({
    values: filterDefaultValues,
    mode: 'onChange',
  });
  const systemCode = watch('businessSystemCode');

  const onChangeCondition = (condition: TFilterCondition) => {
    setFilterCondition(condition);
  };

  const onSubmitForm = () => {
    const formData = getValues();
    const { key, value } = filterCondition;

    onChange({ [key]: value, ...formData });
  };

  const onResetBusinessSystemCode = () => {
    setValue('businessSystemCode', undefined);
    if (!filterDefaultValues?.businessSystemCode)
      setBusinessSystemCodeDesc('시스템 코드를 검색하면 코드가 입력됩니다.');
  };

  const onResetForm = () => {
    reset(filterDefaultValues);
    onResetBusinessSystemCode();
    setFilterCondition(filterPanelDefaultCondition);
    onChange(filterDefaultValues);
  };

  const messageTypeList = useGetOptionsByCommonCode({
    code: ECommonCodeByCode.MESSAGE_TYPE,
    hasAllOption: true,
    upperCaseLabel: true,
  });

  const { data: systemCodeData } = useGetBusinessSystemCode({
    query: { searchOption: SearchOptionEnum.CODE, keyword: systemCode || '' },
    enabled: !!systemCode,
  });

  useEffect(() => {
    setBusinessSystemCodeDesc(systemCodeData?.fullName || '시스템 코드를 검색하면 코드가 입력됩니다.');
  }, [systemCodeData]);

  return (
    <StyledPageContentSection>
      <FormContainer>
        <FormControlContainer span={2}>
          <SearchInputBaseDropdownControl
            options={conditionOptions}
            label="조회조건"
            condition={filterCondition}
            onChange={onChangeCondition}
          />
        </FormControlContainer>

        <FormControlContainer span={2}>
          <Controller
            name="businessSystemCode"
            control={control}
            render={({ field: { value } }) => (
              <SearchInputWithModal
                label="업무 시스템 코드"
                value={value}
                placeholder="업무 시스템 코드 검색"
                description={businessSystemCodeDesc}
                handleSearchIconClick={() => systemCodeModalRef?.current?.show()}
                resetValue={onResetBusinessSystemCode}
                showReset={value !== filterDefaultValues?.businessSystemCode}
              />
            )}
          />
        </FormControlContainer>

        <FormControlContainer>
          <Controller
            name="format"
            control={control}
            render={({ field: { onChange, value } }) => (
              <SelectControlLabel
                label="메시지 타입"
                options={messageTypeList}
                value={value || ''}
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
                value={value?.toString() ?? 'true'}
                onChange={onChange}
              />
            )}
          />
        </FormControlContainer>

        <FormControlContainer span={2}>
          <Controller
            name="states"
            control={control}
            render={({ field: { onChange, value } }) => (
              <CheckboxControlLabel
                name="progress"
                label="진행상태"
                options={progressStatusOptions}
                onChange={onChange}
                values={value || []}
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
      <SearchSystemCodeModal
        modalRef={systemCodeModalRef}
        onSubmit={(data: ISearchSystemCode) => {
          setValue('businessSystemCode', data.code);
          systemCodeModalRef?.current?.hide();
        }}
      />
    </StyledPageContentSection>
  );
};
export default FilterPanel;
