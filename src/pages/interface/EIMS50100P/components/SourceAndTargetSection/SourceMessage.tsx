import { Controller } from 'react-hook-form';

import { Box, Divider, Stack } from '@mui/material';

import LabelField from '@/components/atoms/label';
import RadioGroupControlLabel from '@/components/molecules/formControls/RadioGroupControlLabel';
import SelectControlLabel from '@/components/molecules/formControls/SelectControlLabel';

import { MessageTypeFieldDto } from '@/apis/generated/data-contracts';
import ExpandWrapper from '@/pages/interface/EIMS50100P/components/ExpandWrapper';
import ExtensionPropertyField from '@/pages/interface/EIMS50100P/components/ExtensionPropertyField';
import CommonMessage from '@/pages/interface/EIMS50100P/components/SourceAndTargetSection/CommonMessage';
import TopMessage from '@/pages/interface/EIMS50100P/components/SourceAndTargetSection/TopMessage';
import { IControl } from '@/pages/interface/EIMS50100P/type';
import { convertBooleanString } from '@/utils/helpers/format';
import { EDefaultOption, useGetOptionsByCommonCode } from '@/utils/hooks/useGetOptionsByCommonCode';

import { booleanStringOptions } from '@/constants/common';
import { BooleanString } from '@/constants/enum';
import { FormContainer, FormControlContainer } from '@/styled/components';
import { ECommonCodeByCode } from '@/types/common';

const SourceMessage = ({
  controlForm,
  systemType,
  position,
  extendedProperties,
}: IControl & { systemType: string } & { position: string } & {
  extendedProperties: MessageTypeFieldDto[];
}) => {
  const system = systemType === 'source' ? 'sourceSystem' : 'targetSystem';
  const messagePosition = position === 'request' ? 'requestMessage' : 'responseMessage';

  const { control, watch } = controlForm;

  const [totalLength, version, useCommonMessage, useTopMessage] = watch([
    `${system}.${messagePosition}.totalLength`,
    `${system}.${messagePosition}.version`,
    `${system}.${messagePosition}.useCommonMessage`,
    `${system}.${messagePosition}.useTopMessage`,
  ]);

  const messageTypeList = useGetOptionsByCommonCode({
    code: ECommonCodeByCode.MESSAGE_TYPE,
    hasAllOption: true,
    typeDefault: EDefaultOption.MESSAGE,
  });

  return (
    <ExpandWrapper title={systemType === 'source' ? '소스 메시지 기본정보' : '타겟 메시지 기본정보'}>
      <>
        <FormContainer>
          <FormControlContainer>
            <Stack alignContent="stretch">
              <LabelField label="총 길이" />
              <Box
                component="p"
                sx={{
                  paddingLeft: '15px',
                  color: (theme) => (!totalLength ? theme.palette.neutralLight[400] : ''),
                }}
              >
                {totalLength || '메시지 길이의 합이 표시됩니다.'}
              </Box>
            </Stack>
          </FormControlContainer>

          <FormControlContainer>
            <Controller
              name={`${system}.${messagePosition}.messageType`}
              control={control}
              render={({ field: { onChange, value } }) => (
                <SelectControlLabel
                  label="메시지 타입"
                  options={messageTypeList}
                  value={value}
                  onChange={onChange}
                />
              )}
            />
          </FormControlContainer>

          {extendedProperties &&
            !!extendedProperties?.length &&
            extendedProperties.map((property, idx) => {
              const isLastRow =
                extendedProperties && idx === extendedProperties?.length - 1 && extendedProperties?.length % 2 !== 0;

              return (
                <FormControlContainer
                  key={property.code}
                  span={isLastRow ? 2 : 1}
                >
                  <Controller
                    name={`${system}.${messagePosition}.properties.${idx}.${property.code}`}
                    control={control}
                    render={({ field: { onChange, value } }) => (
                      <ExtensionPropertyField
                        field={property}
                        value={value}
                        onChange={onChange}
                      />
                    )}
                  />
                </FormControlContainer>
              );
            })}

          <FormControlContainer span={2}>
            <Stack alignContent="stretch">
              <LabelField label="버전정보" />
              <Box
                component="p"
                paddingLeft={4}
              >
                {version || '1'}
              </Box>
            </Stack>
          </FormControlContainer>
        </FormContainer>
        <FormContainer marginTop={4}>
          <FormControlContainer>
            <Controller
              name={`${system}.${messagePosition}.useCommonMessage`}
              control={control}
              render={({ field: { onChange, value } }) => (
                <RadioGroupControlLabel
                  label="공통메시지 사용여부"
                  options={booleanStringOptions}
                  value={value || BooleanString.FALSE}
                  onChange={onChange}
                />
              )}
            />
          </FormControlContainer>
          <FormControlContainer width="100%">
            <Controller
              name={`${system}.${messagePosition}.useTopMessage`}
              control={control}
              render={({ field: { onChange, value } }) => (
                <RadioGroupControlLabel
                  label="상위메시지 사용여부"
                  options={booleanStringOptions}
                  value={value || BooleanString.FALSE}
                  onChange={onChange}
                />
              )}
            />
          </FormControlContainer>
        </FormContainer>
        {convertBooleanString(useCommonMessage) ? (
          <CommonMessage
            controlForm={controlForm}
            systemType={systemType}
            position={position}
          />
        ) : null}
        {convertBooleanString(useTopMessage) ? (
          <TopMessage
            controlForm={controlForm}
            systemType={systemType}
            position={position}
          />
        ) : null}
        {convertBooleanString(useTopMessage) || convertBooleanString(useCommonMessage) ? (
          <Divider sx={{ marginTop: 5 }} />
        ) : null}
      </>
    </ExpandWrapper>
  );
};

export default SourceMessage;
