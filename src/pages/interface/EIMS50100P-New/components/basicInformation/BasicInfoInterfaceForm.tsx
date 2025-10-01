import { Controller } from 'react-hook-form';

import SelectControlLabel from '@/components/molecules/formControls/SelectControlLabel';
import TextFieldControlLabel from '@/components/molecules/formControls/TextFieldControlLabel';
import GridItem from '@/components/molecules/gridItem';
import { channelCodeSampleData } from '@/components/organisms/modals/const';

import { ResourceTypeEnum } from '@/apis/generated/data-contracts';
import { useGetExtensionPropertyByTypeCombination } from '@/apis/hooks/extensionProperty.hooks';
import { cycleSampleData, transmissionTypeSampleData } from '@/pages/interface/EIMS50100P-New/constant';
import { IControl } from '@/pages/interface/EIMS50100P-New/type';
import { EDefaultOption, useGetOptionsByCommonCode } from '@/utils/hooks/useGetOptionsByCommonCode';

import { messageTypeOptions } from '@/constants/common';
import { FormContainer, FormControlContainer } from '@/styled/components';
import { ECommonCodeByCode, IOption } from '@/types/common';

const BasicInfoInterfaceForm = ({ controlForm }: IControl) => {
  const {
    control,
    watch,
    formState: { errors },
  } = controlForm;

  const { version, category = '', processingClassification = '', processingMethod = '' } = watch('basicInformation');
  const interfaceTypeList = useGetOptionsByCommonCode({
    code: ECommonCodeByCode.INTERFACE_TYPE,
    hasAllOption: true,
    typeDefault: EDefaultOption.MESSAGE,
  });
  const interfaceHandlingList = useGetOptionsByCommonCode({
    code: ECommonCodeByCode.INTERFACE_HANDLING_TYPE,
    hasAllOption: true,
    typeDefault: EDefaultOption.MESSAGE,
  });
  const interfaceResponseList = useGetOptionsByCommonCode({
    code: ECommonCodeByCode.INTERFACE_RESPONSE_TYPE,
    hasAllOption: true,
    typeDefault: EDefaultOption.MESSAGE,
  });

  const { data: extensionProperty } = useGetExtensionPropertyByTypeCombination({
    query: {
      resourceType: ResourceTypeEnum.INTERFACE,
      interfaceType: category,
      handlingType: processingClassification,
      responseType: processingMethod,
    },
    enabled: !!(category && processingClassification && processingMethod),
  });

  return (
    <FormContainer
      marginTop={5}
      columns={3}
    >
      <FormControlContainer>
        <Controller
          name="basicInformation.channelCode"
          control={control}
          render={({ field: { onChange, value } }) => (
            <SelectControlLabel
              label="채널코드"
              options={channelCodeSampleData}
              value={value || ''}
              onChange={onChange}
              placeholder="채널코드를 선택하세요"
              required
              errorMessage={errors.basicInformation?.channelCode?.message || ''}
            />
          )}
        />
      </FormControlContainer>

      <FormControlContainer>
        <Controller
          name="basicInformation.serialNumber"
          control={control}
          render={({ field: { onChange, value } }) => (
            <TextFieldControlLabel
              label="화면일련번호"
              placeholder="10자리 입력"
              autoComplete="off"
              value={value || ''}
              onChange={onChange}
              errorMessage={errors.basicInformation?.serialNumber?.message || ''}
            />
          )}
        />
      </FormControlContainer>

      <FormControlContainer>
        <GridItem
          label="버전"
          content={version}
        />
      </FormControlContainer>

      <FormControlContainer
        span={3}
        columns={1}
      >
        <Controller
          name="basicInformation.comments"
          control={control}
          render={({ field: { onChange, value } }) => (
            <TextFieldControlLabel
              label="설명"
              placeholder="설명 입력"
              autoComplete="off"
              value={value || ''}
              onChange={onChange}
            />
          )}
        />
      </FormControlContainer>

      <FormControlContainer>
        <Controller
          name="basicInformation.category"
          control={control}
          render={({ field: { onChange, value } }) => (
            <SelectControlLabel
              label="유형"
              options={interfaceTypeList as IOption<string>[]}
              value={value || messageTypeOptions[0].value}
              onChange={onChange}
              required
              placeholder="유형을 선택하세요"
              errorMessage={errors.basicInformation?.category?.message || ''}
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
              value={value || messageTypeOptions[0].value}
              onChange={onChange}
              required
              errorMessage={errors.basicInformation?.processingClassification?.message || ''}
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
              value={value || messageTypeOptions[0].value}
              onChange={onChange}
              required
              placeholder="‘처리방식을 선택하세요"
              errorMessage={errors.basicInformation?.processingMethod?.message || ''}
            />
          )}
        />
      </FormControlContainer>

      <FormControlContainer>
        <Controller
          name="basicInformation.transmissionType"
          control={control}
          render={({ field: { onChange, value } }) => (
            <SelectControlLabel
              label="전송유형"
              options={transmissionTypeSampleData}
              value={value || transmissionTypeSampleData[0].value}
              onChange={onChange}
              required
              placeholder="유형을 선택하세요"
              errorMessage={errors.basicInformation?.transmissionType?.message || ''}
            />
          )}
        />
      </FormControlContainer>

      <FormControlContainer>
        <Controller
          name="basicInformation.cycle"
          control={control}
          render={({ field: { onChange, value } }) => (
            <SelectControlLabel
              label="발생주기"
              options={cycleSampleData}
              value={value || cycleSampleData[0].value}
              onChange={onChange}
              required
              errorMessage={errors.basicInformation?.cycle?.message || ''}
            />
          )}
        />
      </FormControlContainer>

      {!!extensionProperty?.fields?.length && (
        <FormControlContainer
          span={3}
          columns={1}
        >
          {extensionProperty.fields.map((field, index) => {
            return (
              <Controller
                key={`InterfaceExtensionProperty_${field.resourceId}_${index}`}
                name={`extendsBasicInformation.${field.code}`}
                control={control}
                render={({ field: { onChange, value } }) => {
                  switch (field.inputType) {
                    case 'SELECT_BOX':
                      return (
                        <SelectControlLabel
                          label={field?.name || ''}
                          options={field.optionList as IOption<string>[]}
                          value={value || field.defaultValue || ''}
                          onChange={onChange}
                          required={field.mandatory}
                        />
                      );
                    case 'TEXT':
                      return (
                        <TextFieldControlLabel
                          label={field.name}
                          value={value || field.defaultValue || ''}
                          onChange={onChange}
                          required={field.mandatory}
                        />
                      );
                    default:
                      return (
                        <GridItem
                          label={field?.name || ''}
                          content={value || field.defaultValue}
                        />
                      );
                  }
                }}
              />
            );
          })}
        </FormControlContainer>
      )}
    </FormContainer>
  );
};

export default BasicInfoInterfaceForm;
