import { useMemo } from 'react';
import { Controller, useFormContext } from 'react-hook-form';

import { Box } from '@mui/material';

import RadioGroupControlLabel from '@/components/molecules/formControls/RadioGroupControlLabel';
import SelectControlLabel from '@/components/molecules/formControls/SelectControlLabel';
import TextFieldControlLabel from '@/components/molecules/formControls/TextFieldControlLabel';
import GridItem from '@/components/molecules/gridItem';

import { MessageTypeFieldDto, MessageTypeFieldTypeEnum } from '@/apis/generated/data-contracts';
import { useGetMessageTypeByCode } from '@/apis/hooks/messageType.hook';
import { InterfaceModel, TMessagePath, TSystemPath } from '@/pages/interface/EIMS50100P-New/type';
import { EDefaultOption, useGetOptionsByCommonCode } from '@/utils/hooks/useGetOptionsByCommonCode';

import { booleanStringOptions } from '@/constants/common';
import { FormContainer, FormControlContainer } from '@/styled/components';
import { ECommonCodeByCode, IOption } from '@/types/common';

const TabBasicInformation = ({ messagePath, systemPath }: { systemPath: TSystemPath; messagePath: TMessagePath }) => {
  const controlForm = useFormContext<InterfaceModel>();
  const { control, watch } = controlForm;

  const { totalLength, version, messageType = '' } = watch(`${systemPath}.${messagePath}`);
  const messageTypeList = useGetOptionsByCommonCode({
    code: ECommonCodeByCode.MESSAGE_TYPE,
    hasAllOption: true,
    typeDefault: EDefaultOption.MESSAGE,
  });

  const { data: messageTypeData } = useGetMessageTypeByCode({ code: messageType });

  const extendedProperties: MessageTypeFieldDto[] = useMemo(() => {
    if (messageTypeData?.fields) {
      return messageTypeData?.fields.filter((extended) => extended.type === MessageTypeFieldTypeEnum.MESSAGE_PROPERTY);
    }
    return [];
  }, [messageTypeData?.fields]);

  return (
    <Box marginTop={5}>
      <FormContainer>
        <FormControlContainer>
          <GridItem
            label="총 길이"
            content={totalLength || '메시지 길이의 합이 표시됩니다.'}
          />
        </FormControlContainer>

        <FormControlContainer>
          <Controller
            name={`${systemPath}.${messagePath}.messageType`}
            control={control}
            render={({ field: { onChange, value = '' } }) => (
              <SelectControlLabel
                label="메시지 타입"
                options={messageTypeList}
                value={value}
                onChange={onChange}
                required
              />
            )}
          />
        </FormControlContainer>

        <FormControlContainer>
          <Controller
            name={`${systemPath}.${messagePath}.comments`}
            control={control}
            render={({ field: { onChange, value = '' } }) => (
              <TextFieldControlLabel
                label="설명"
                placeholder="설명 입력"
                autoComplete="off"
                value={value}
                onChange={onChange}
              />
            )}
          />
        </FormControlContainer>

        <FormControlContainer>
          <GridItem
            label="버전정보"
            content={version}
          />
        </FormControlContainer>
      </FormContainer>

      <FormContainer marginTop={4}>
        <FormControlContainer>
          <Controller
            name={`${systemPath}.${messagePath}.useCommonMessage`}
            control={control}
            render={({ field: { onChange, value = '' } }) => (
              <RadioGroupControlLabel
                label="공통메시지 사용여부"
                options={booleanStringOptions}
                value={value}
                onChange={onChange}
              />
            )}
          />
        </FormControlContainer>

        <FormControlContainer width="100%">
          <Controller
            name={`${systemPath}.${messagePath}.useTopMessage`}
            control={control}
            render={({ field: { onChange, value = '' } }) => (
              <RadioGroupControlLabel
                label="상위메시지 사용여부"
                options={booleanStringOptions}
                value={value}
                onChange={onChange}
              />
            )}
          />
        </FormControlContainer>

        {extendedProperties.map((extendedProperty) => {
          return (
            <FormControlContainer key={extendedProperty.code}>
              <Controller
                name={`${systemPath}.${messagePath}.properties.${extendedProperty.code as string}`}
                control={control}
                render={({ field: { onChange, value } }) => (
                  <SelectControlLabel
                    label={extendedProperty.name || ''}
                    options={(extendedProperty.optionList || []).map((option) => {
                      return { label: option.label, value: option.value } as IOption<string>;
                    })}
                    value={
                      (value as string) ||
                      (extendedProperty.optionList && extendedProperty.optionList.length
                        ? extendedProperty.optionList?.[0]?.value || ''
                        : '')
                    }
                    onChange={onChange}
                  />
                )}
              />
            </FormControlContainer>
          );
        })}
      </FormContainer>
    </Box>
  );
};

export default TabBasicInformation;
