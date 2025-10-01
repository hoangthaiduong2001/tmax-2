import { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';

import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import { Box, Button, Stack } from '@mui/material';

import CmDropdown from '@/components/atoms/dropdown';
import CommonTextField from '@/components/atoms/input/CommonTextField';
import SelectControlLabel from '@/components/molecules/formControls/SelectControlLabel';
import {
  headerMessageInitialValues,
  headerMessageOptions,
  totalOptionValue,
} from '@/components/organisms/modals/EIMS30104M/constants';
import { CommonHeaderMessageInquiryModel } from '@/components/organisms/modals/EIMS30104M/models';
import { TFilterProps, TFilterSearchType } from '@/components/organisms/modals/EIMS30104M/types';

import { useGetOptionsByCommonCode } from '@/utils/hooks/useGetOptionsByCommonCode';

import { componentSize } from '@/constants/theme';
import { FilterFormActions, FormContainer, FormControlContainer } from '@/styled/components';
import { ECommonCodeByCode } from '@/types/common';

const resolver = classValidatorResolver(CommonHeaderMessageInquiryModel);

const FilterPanel = ({ isOpen, handleSearch }: TFilterProps) => {
  const systemTypeOptions = useGetOptionsByCommonCode({
    code: ECommonCodeByCode.INTERFACE_TYPE,
    hasAllOption: true,
    upperCaseLabel: true,
  });

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
    setValue,
    reset,
  } = useForm({
    resolver,
    values: headerMessageInitialValues,
    mode: 'onChange',
  });

  const onResetForm = () => {
    reset(headerMessageInitialValues);
    handleSearch({});
  };

  const onSubmitForm = (values: TFilterSearchType) => {
    const { select, field, interfaceType } = values;

    handleSearch({
      interfaceType: interfaceType === totalOptionValue ? undefined : interfaceType,
      ...(select !== totalOptionValue && field ? { [select as string]: field } : { all: field }),
    });
  };

  const selectField = watch('select');

  useEffect(() => {
    if (!isOpen) {
      reset(headerMessageInitialValues);
    }
  }, [isOpen]);

  useEffect(() => {
    if (selectField === headerMessageOptions[0].value) {
      setValue('field', '');
    }
  }, [selectField]);

  return (
    <>
      <FormContainer columns={1}>
        <FormControlContainer>
          <Controller
            name="interfaceType"
            control={control}
            render={({ field: { onChange, value } }) => (
              <SelectControlLabel
                labelSx={{ minWidth: '120px !important' }}
                label="유형"
                options={systemTypeOptions}
                value={value || ''}
                onChange={onChange}
                selectSx={{ width: componentSize.dropdownSearchModal }}
              />
            )}
          />
        </FormControlContainer>
        <FormControlContainer>
          <Stack>
            <Stack
              padding={3}
              width="120px"
              bgcolor={(theme) => theme.palette.neutralLight[50]}
              alignItems={'center'}
              borderRight={(theme) => `1px solid ${theme.palette.border['01']}`}
            >
              조회조건
            </Stack>

            <Stack
              padding={3}
              gap={2}
              flex={1}
            >
              <Box width={componentSize.dropdownSearchModal}>
                <Controller
                  name="select"
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <CmDropdown
                      data={headerMessageOptions}
                      value={value}
                      onChange={onChange}
                    />
                  )}
                />
              </Box>

              <Stack flex={1}>
                <Controller
                  name="field"
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <CommonTextField
                      width="100%"
                      hiddenLabel
                      margin="none"
                      value={value}
                      disabled={selectField === headerMessageOptions[0].value}
                      onChange={onChange}
                      placeholder="Place Holder"
                      errorMessage={errors.field?.message}
                      maxLength={50}
                    />
                  )}
                />
              </Stack>
            </Stack>
          </Stack>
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
          sx={{ width: componentSize.buttonSearchModal }}
          className="modalSearchButton"
        >
          검색
        </Button>
      </FilterFormActions>
    </>
  );
};

export default FilterPanel;
