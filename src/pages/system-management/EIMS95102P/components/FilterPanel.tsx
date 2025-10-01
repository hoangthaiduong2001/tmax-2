import { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';

import { Button } from '@mui/material';

import SelectControlLabel from '@/components/molecules/formControls/SelectControlLabel';

import { ExtensionPropertyPageQueryDto } from '@/apis/generated/data-contracts';
import { filterDefaultValues, resourceOptions } from '@/pages/system-management/EIMS95102P/constants';
import { TFilterSearchRequest } from '@/pages/system-management/EIMS95102P/types';
import { useGetOptionsByCommonCode } from '@/utils/hooks/useGetOptionsByCommonCode';

import { allDropdownOptions } from '@/constants/common';
import { FilterFormActions, FormContainer, FormControlContainer, StyledPageContentSection } from '@/styled/components';
import { ECommonCodeByCode } from '@/types/common';

const FilterPanel = ({
  onChangeForm,
  defaultConditions,
}: {
  onChangeForm: (values: TFilterSearchRequest) => void;
  defaultConditions: ExtensionPropertyPageQueryDto;
}) => {
  const { control, handleSubmit, reset } = useForm<TFilterSearchRequest>({
    defaultValues: filterDefaultValues,
  });

  const useCommonCodeOptions = (code: ECommonCodeByCode) => {
    return useGetOptionsByCommonCode({ code, hasAllOption: true });
  };

  const interfaceTypeOptions = useCommonCodeOptions(ECommonCodeByCode.INTERFACE_TYPE);
  const handlingTypeOptions = useCommonCodeOptions(ECommonCodeByCode.INTERFACE_HANDLING_TYPE);
  const responseTypeOptions = useCommonCodeOptions(ECommonCodeByCode.INTERFACE_RESPONSE_TYPE);

  const submitForm = (values: TFilterSearchRequest) => {
    onChangeForm(values);
  };

  const onResetForm = () => {
    reset(filterDefaultValues);
    onChangeForm(filterDefaultValues);
  };

  useEffect(() => {
    if (defaultConditions) {
      const { handlingType, interfaceType, resourceType, responseType } = defaultConditions;
      reset({
        handlingType: handlingType || allDropdownOptions.value,
        interfaceType: interfaceType || allDropdownOptions.value,
        resourceType: resourceType || allDropdownOptions.value,
        responseType: responseType || allDropdownOptions.value,
      });
    }
  }, []);

  return (
    <StyledPageContentSection>
      <FormContainer columns={2}>
        <FormControlContainer>
          <Controller
            name="resourceType"
            control={control}
            render={({ field: { onChange, value } }) => (
              <SelectControlLabel
                label="리소스"
                options={resourceOptions}
                value={value || resourceOptions[0].value}
                onChange={onChange}
              />
            )}
          />
        </FormControlContainer>
        <FormControlContainer>
          <Controller
            name="interfaceType"
            control={control}
            render={({ field: { onChange, value } }) => (
              <SelectControlLabel
                label="유형"
                options={interfaceTypeOptions}
                value={value}
                onChange={onChange}
              />
            )}
          />
        </FormControlContainer>
        <FormControlContainer>
          <Controller
            name="handlingType"
            control={control}
            render={({ field: { onChange, value } }) => (
              <SelectControlLabel
                label="처리구분"
                options={handlingTypeOptions}
                value={value}
                onChange={onChange}
              />
            )}
          />
        </FormControlContainer>
        <FormControlContainer>
          <Controller
            name="responseType"
            control={control}
            render={({ field: { onChange, value } }) => (
              <SelectControlLabel
                label="처리방식"
                options={responseTypeOptions}
                value={value}
                onChange={onChange}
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
          size="small"
        >
          초기화
        </Button>
        <Button
          variant="contained"
          onClick={handleSubmit(submitForm)}
          size="medium"
          className="pageSearchButton"
        >
          검색
        </Button>
      </FilterFormActions>
    </StyledPageContentSection>
  );
};

export default FilterPanel;
