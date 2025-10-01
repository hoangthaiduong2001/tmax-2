import { UseFormReturn } from 'react-hook-form';
import { useParams } from 'react-router-dom';

import { Stack, Typography } from '@mui/material';

import DetailResponseModule from '@/components/organisms/detailResponseModule';

import { ValidationResponseDto } from '@/apis/generated/data-contracts';
import { InterfaceIdCode, InterfaceIdDivider } from '@/pages/integrated-inquiry/EIMS60102P/styled';
import { StyledTypography } from '@/pages/interface/EIMS50100P/styled';
import { InterfaceModel } from '@/pages/interface/EIMS50100P/type';
import { formatInterfaceId } from '@/pages/interface/EIMS50100P/utils';

const InterfaceId = ({
  controlForm,
  errorData,
  isShowErrorData,
}: {
  controlForm: UseFormReturn<InterfaceModel>;
  errorData?: ValidationResponseDto;
  isShowErrorData?: boolean;
}) => {
  const params = useParams();
  const [channelCode, targetSystemCode, sourceSystemCode, serialNumber, basicInformation] = controlForm.watch([
    'channelCode',
    'targetSystem.code',
    'sourceSystem.code',
    'serialNumber',
    'basicInformation',
  ]);

  const interfaceIdChar = formatInterfaceId(
    channelCode,
    sourceSystemCode,
    basicInformation?.category,
    targetSystemCode,
    basicInformation?.processingClassification,
    basicInformation?.processingMethod,
    serialNumber
  );

  return (
    <>
      <Stack>
        <Typography variant="sectionTitle">인터페이스ID</Typography>
        {!!params.id && isShowErrorData && <DetailResponseModule errorData={errorData} />}
      </Stack>
      <Stack
        columnGap={2}
        justifyContent="center"
        alignItems="center"
        marginTop={4}
        marginBottom={5}
      >
        {interfaceIdChar.map((char, id) =>
          char === '-' ? (
            <InterfaceIdDivider key={id}>
              <StyledTypography>-</StyledTypography>
            </InterfaceIdDivider>
          ) : (
            <InterfaceIdCode key={id}>
              <StyledTypography>{char}</StyledTypography>
            </InterfaceIdCode>
          )
        )}
      </Stack>
    </>
  );
};

export default InterfaceId;
