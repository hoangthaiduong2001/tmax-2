import { useEffect, useRef } from 'react';
import { Controller, useForm } from 'react-hook-form';

import { Box, Button, Stack } from '@mui/material';

import CommonTextField from '@/components/atoms/input/CommonTextField';
import CheckboxControlLabel from '@/components/molecules/formControls/CheckboxControlLabel';
import RadioGroupControlLabel from '@/components/molecules/formControls/RadioGroupControlLabel';
import SearchInputButton from '@/components/molecules/formControls/SearchInputButton';
import SelectControlLabel from '@/components/molecules/formControls/SelectControlLabel';
import SearchCommonCodeProps from '@/components/organisms/modals/EIMS30123M';

import { CommonCodePropertyDto, StatesEnum } from '@/apis/generated/data-contracts';
import { InformationIcon } from '@/assets/icons';
import { StyledTooltip } from '@/pages/common-message/styled';
import {
  CmHeaderMessageFilterFormDefaultValue,
  conditionOptions,
  progressStatusOptions,
} from '@/pages/foundation-data-manage/EIMS85100P/const';
import { CmHeaderMessageFilterFormType, FilterProps } from '@/pages/foundation-data-manage/EIMS85100P/types';

import { booleanStringOptions, interfaceTypeOptions } from '@/constants/common';
import { BooleanString } from '@/constants/enum';
import { dropdownSize } from '@/constants/theme';
import { FilterFormActions, FormContainer, FormControlContainer, StyledPageContentSection } from '@/styled/components';
import { IDialogBaseRef, IPlainObject } from '@/types/common';

const CmHeaderMessageSearchForm = ({ onChange, defaultConditions }: FilterProps) => {
  const openModalRef = useRef<IDialogBaseRef>(null);

  const { control, handleSubmit, reset, watch, setValue } = useForm<CmHeaderMessageFilterFormType>({
    defaultValues: CmHeaderMessageFilterFormDefaultValue,
  });

  const isDisableExternalOrganizationNameOption = watch().interfaceType !== 'FEP';

  const onSubmitForm = (formValues: CmHeaderMessageFilterFormType) => {
    onChange(formValues);
  };

  const handleData = (data: CommonCodePropertyDto) => {
    setValue('externalAgencyCode', { name: data.name || '', code: data.code || '' });
  };

  const onResetForm = () => {
    reset(CmHeaderMessageFilterFormDefaultValue);
    onChange(CmHeaderMessageFilterFormDefaultValue);
  };

  const resetValues = () => {
    setValue('externalAgencyCode', { name: '', code: '' });
  };

  useEffect(() => {
    const queryParams: IPlainObject = {};
    defaultConditions &&
      Object.keys(defaultConditions).forEach((key) => {
        switch (key) {
          case 'states':
            queryParams[key] = [...(defaultConditions[key] || [])];
            setValue(
              'states',
              queryParams[key].length === 0
                ? (progressStatusOptions.slice(1).map((el) => el.value) as StatesEnum[])
                : queryParams[key]
            );
            break;

          case 'name':
          case 'creator':
          case 'messageId':
            queryParams['dropdownName'] = key;
            queryParams['dropdownValue'] = defaultConditions[key];
            setValue('dropdownName', key);
            setValue('dropdownValue', defaultConditions[key] || '');
            break;

          case 'externalAgencyCode':
            queryParams[key] = {
              ...queryParams[key],
              code: defaultConditions[key],
            };
            setValue('externalAgencyCode.code', defaultConditions[key] || '');
            break;

          case 'agencyCodeName': {
            queryParams['externalAgencyCode'] = {
              ...queryParams['externalAgencyCode'],
              name: defaultConditions[key],
            };
            setValue('externalAgencyCode.name', defaultConditions[key] || '');
            break;
          }

          default:
            queryParams[key] = defaultConditions[key];
            setValue(
              key as 'interfaceType' | 'inUse',
              key === 'interfaceType' && defaultConditions[key] === ''
                ? interfaceTypeOptions[0].value
                : defaultConditions[key]
            );
            break;
        }
      });

    if (Object.keys(queryParams).length > 0) {
      onChange(queryParams as CmHeaderMessageFilterFormType);
    }
  }, []);

  return (
    <StyledPageContentSection>
      <FormContainer columns={2}>
        <FormControlContainer span={2}>
          <Controller
            name="interfaceType"
            control={control}
            render={({ field: { onChange, value } }) => (
              <SelectControlLabel
                label="유형"
                options={interfaceTypeOptions}
                value={value as string}
                onChange={(val) => {
                  resetValues();
                  onChange(val);
                }}
                selectSx={{ width: dropdownSize.medium }}
              />
            )}
          />
        </FormControlContainer>
        <FormControlContainer span={2}>
          <Stack
            alignItems="center"
            columnGap={2}
          >
            <Controller
              name="dropdownName"
              control={control}
              render={({ field: { onChange, value } }) => (
                <SelectControlLabel
                  label="조회조건"
                  options={conditionOptions}
                  value={value as string}
                  onChange={onChange}
                  selectSx={{ width: dropdownSize.medium }}
                  controlSx={{ paddingRight: 0 }}
                />
              )}
            />
            <Controller
              name="dropdownValue"
              control={control}
              render={({ field: { onChange, value } }) => (
                <CommonTextField
                  value={value as string}
                  onChange={onChange}
                  placeholder="Placeholder"
                  margin="0px"
                  padding="0 8px 0 0"
                  maxLength={100}
                />
              )}
            />
          </Stack>
        </FormControlContainer>
        <FormControlContainer>
          <Controller
            name="externalAgencyCode"
            control={control}
            render={({ field: { value } }) => (
              <SearchInputButton
                helperIcon={
                  <StyledTooltip
                    title={'유형이 FEP일 경우에만 대외기관명 조회 가능'}
                    placement="bottom-start"
                    followCursor
                  >
                    <Box>
                      <InformationIcon />
                    </Box>
                  </StyledTooltip>
                }
                label="대외기관명"
                placeholder="공통코드 검색"
                description={value?.name || '시스템 코드를 검색하면 코드가 입력됩니다.'}
                value={value?.code || ''}
                disabled={isDisableExternalOrganizationNameOption}
                handleSearchIconClick={() => openModalRef.current?.show()}
                controlSx={{
                  '.MuiInputBase-colorPrimary': {
                    backgroundColor: (theme) => theme.palette.neutralLight[0] + '!important',
                  },
                  '.Mui-disabled': {
                    backgroundColor: (theme) => theme.palette.neutralLight[50] + ' !important',
                  },
                }}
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
                value={value?.toString() ?? BooleanString.TRUE}
                onChange={onChange}
              />
            )}
          />
        </FormControlContainer>
        <FormControlContainer span={2}>
          <Controller
            name="states"
            control={control}
            render={({ field: { onChange, value } }) => {
              if (value?.length === progressStatusOptions.length - 1) {
                value = ['all' as StatesEnum, ...value];
              }
              return (
                <CheckboxControlLabel
                  name="progress"
                  label="진행상태"
                  options={progressStatusOptions}
                  onChange={onChange}
                  values={value || []}
                />
              );
            }}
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
          sx={{ minWidth: '73px' }}
        >
          검색
        </Button>
      </FilterFormActions>

      <SearchCommonCodeProps
        modalRef={openModalRef}
        onSubmit={(data: CommonCodePropertyDto) => {
          handleData(data);
        }}
        code="EXTERNAL_AGENCY_CODE"
      />
    </StyledPageContentSection>
  );
};

export default CmHeaderMessageSearchForm;
