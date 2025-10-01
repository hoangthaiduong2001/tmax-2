import { useFormContext } from 'react-hook-form';

import { Stack, Typography } from '@mui/material';

import BasicInfoInterfaceForm from '@/pages/interface/EIMS50100P-New/components/basicInformation/BasicInfoInterfaceForm';
import { InterfaceIdCode, InterfaceIdDivider, StyledTypography } from '@/pages/interface/EIMS50100P-New/styled';
import { InterfaceModel } from '@/pages/interface/EIMS50100P-New/type';

import { StyledPageContentSection } from '@/styled/components';

const InterfaceInformationSection = () => {
  const controlForm = useFormContext<InterfaceModel>();

  const [channelCode, serialNumber, targetSystemCode, sourceSystemCode] = controlForm.watch([
    'basicInformation.channelCode',
    'basicInformation.serialNumber',
    'targetSystem.systemCode',
    'sourceSystem.systemCode',
  ]);

  return (
    <>
      <StyledPageContentSection>
        <Typography variant="sectionTitle">인터페이스ID</Typography>

        <Stack
          columnGap={2}
          justifyContent="center"
          alignItems="center"
          marginTop={4}
          marginBottom={5}
        >
          {channelCode ? (
            [...channelCode].map((char, id) => (
              <InterfaceIdCode key={'channel' + char + id}>
                <StyledTypography>{char}</StyledTypography>
              </InterfaceIdCode>
            ))
          ) : (
            <InterfaceIdCode key={'channelEmpty'}>
              <StyledTypography />
            </InterfaceIdCode>
          )}

          <InterfaceIdDivider>
            <StyledTypography>-</StyledTypography>
          </InterfaceIdDivider>

          {targetSystemCode ? (
            [...targetSystemCode].map((char, id) => (
              <InterfaceIdCode key={'target' + char + id}>
                <StyledTypography>{char}</StyledTypography>
              </InterfaceIdCode>
            ))
          ) : (
            <InterfaceIdCode key={'targetEmpty'}>
              <StyledTypography />
            </InterfaceIdCode>
          )}

          <InterfaceIdDivider>
            <StyledTypography>-</StyledTypography>
          </InterfaceIdDivider>

          {sourceSystemCode ? (
            [...sourceSystemCode].map((char, id) => (
              <InterfaceIdCode key={'source' + char + id}>
                <StyledTypography>{char}</StyledTypography>
              </InterfaceIdCode>
            ))
          ) : (
            <InterfaceIdCode key={'sourceEmpty'}>
              <StyledTypography />
            </InterfaceIdCode>
          )}

          <InterfaceIdDivider>
            <StyledTypography>-</StyledTypography>
          </InterfaceIdDivider>

          {serialNumber ? (
            [...serialNumber].map((char, id) => (
              <InterfaceIdCode key={'serial' + char + id}>
                <StyledTypography>{char}</StyledTypography>
              </InterfaceIdCode>
            ))
          ) : (
            <InterfaceIdCode key={'serialEmpty'}>
              <StyledTypography />
            </InterfaceIdCode>
          )}
        </Stack>

        <BasicInfoInterfaceForm controlForm={controlForm} />
      </StyledPageContentSection>
    </>
  );
};

export default InterfaceInformationSection;
