import { useEffect } from 'react';
import { Controller } from 'react-hook-form';

import SelectControlLabel from '@/components/molecules/formControls/SelectControlLabel';

import { PropertyTypeEnum, ResourceTypeEnum } from '@/apis/generated/data-contracts';
import { useGetExtensionPropertyByTypeCombination } from '@/apis/hooks/extensionProperty.hooks';
import ExtensionPropertyField from '@/pages/interface/EIMS50100P/components/ExtensionPropertyField';
import { IControl } from '@/pages/interface/EIMS50100P/type';
import { EDefaultOption, useGetOptionsByCommonCode } from '@/utils/hooks/useGetOptionsByCommonCode';

import { FormControlContainer } from '@/styled/components';
import { ECommonCodeByCode, IOption } from '@/types/common';

export interface IBasicInformationSection {
  category?: string;
  processingClassification?: string;
  processingMethod?: string;
}

const BasicInformationSection = ({ controlForm }: IControl) => {
  const { control, watch, setValue, getValues } = controlForm;

  const formData: IBasicInformationSection = watch('basicInformation');

  const interfaceTypeList = useGetOptionsByCommonCode({
    code: ECommonCodeByCode.INTERFACE_TYPE,
    typeDefault: EDefaultOption.MESSAGE,
    hasAllOption: true,
  });

  const interfaceHandlingList = useGetOptionsByCommonCode({
    code: ECommonCodeByCode.INTERFACE_HANDLING_TYPE,
    typeDefault: EDefaultOption.MESSAGE,
    hasAllOption: true,
  });

  const interfaceResponseList = useGetOptionsByCommonCode({
    code: ECommonCodeByCode.INTERFACE_RESPONSE_TYPE,
    typeDefault: EDefaultOption.MESSAGE,
    hasAllOption: true,
  });

  const { data: extensionProperty, isFetching: isExtendedPropertiesFetching } =
    useGetExtensionPropertyByTypeCombination({
      query: {
        resourceType: ResourceTypeEnum.INTERFACE,
        interfaceType: formData?.category || '',
        handlingType: formData?.processingClassification || '',
        responseType: formData?.processingMethod || '',
      },
      enabled: !!formData?.category && !!formData.processingClassification && !!formData.processingMethod,
    });

  useEffect(() => {
    const currentExProps = getValues('ExtendedProperties').filter(
      (item) => item.type !== PropertyTypeEnum.EXTENSION_PROPERTY
    );

    setValue('ExtendedProperties', currentExProps);
    setValue('basicInfoExtendedProperties', []);
  }, [isExtendedPropertiesFetching]);

  return (
    <>
      <FormControlContainer>
        <Controller
          name="basicInformation.category"
          control={control}
          render={({ field: { onChange, value } }) => (
            <SelectControlLabel
              label="유형"
              options={interfaceTypeList as IOption<string>[]}
              value={value || ''}
              onChange={onChange}
              required
              placeholder="유형을 선택하세요."
            />
          )}
        />
      </FormControlContainer>

      <FormControlContainer>
        <Controller
          name="basicInformation.processingClassification"
          control={control}
          render={({ field: { onChange, value } }) => (
            <SelectControlLabel
              label="처리구분"
              options={interfaceHandlingList as IOption<string>[]}
              value={value || ''}
              onChange={onChange}
              required
              placeholder="처리구분을 선택하세요."
            />
          )}
        />
      </FormControlContainer>

      <FormControlContainer>
        <Controller
          name="basicInformation.processingMethod"
          control={control}
          render={({ field: { onChange, value } }) => (
            <SelectControlLabel
              label="처리방식"
              options={interfaceResponseList as IOption<string>[]}
              value={value || ''}
              onChange={onChange}
              required
              placeholder="처리방식을 선택하세요."
            />
          )}
        />
      </FormControlContainer>

      {extensionProperty?.fields &&
        !!extensionProperty?.fields?.length &&
        extensionProperty?.fields?.map((field, idx) => (
          <FormControlContainer
            key={`InterfaceExtensionProperty_${field.resourceId}`}
            span={3}
          >
            <Controller
              name={`basicInfoExtendedProperties.${idx}.value`}
              control={control}
              render={({ field: { onChange, value } }) => {
                setValue(`basicInfoExtendedProperties.${idx}.sequence`, field?.sequence || 0);
                setValue(`basicInfoExtendedProperties.${idx}.key`, field?.code || '');
                setValue(`basicInfoExtendedProperties.${idx}.label`, field?.name || '');
                setValue(`basicInfoExtendedProperties.${idx}.type`, PropertyTypeEnum.EXTENSION_PROPERTY);

                return (
                  <ExtensionPropertyField
                    field={field}
                    value={String(value)}
                    onChange={onChange}
                  />
                );
              }}
            />
          </FormControlContainer>
        ))}
    </>
  );
};

export default BasicInformationSection;
