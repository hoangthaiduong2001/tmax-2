import { Fragment } from 'react';

import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import { Box, Typography } from '@mui/material';

import { InterfaceIdFieldStringIndexTypeEnum, InterfaceIdFieldTypeEnum } from '@/apis/generated/data-contracts';
import { InterfaceIdRuleSettingModel } from '@/pages/system-management/EIMS95104P/model';
import { InterfaceIdCode, StyledTypography } from '@/pages/system-management/EIMS95104P/styled';

import theme from '@/theme';

const PreviewInterfaceCode = ({ value, delimiter }: { value: InterfaceIdRuleSettingModel[]; delimiter?: string }) => {
  const generateIDCode = (data: InterfaceIdRuleSettingModel[], delimiter?: string) => {
    if (delimiter && delimiter !== '/' && delimiter !== '-' && delimiter !== '_') {
      return Array.from([]);
    }

    const formattedElements = data.map((field) => {
      // check delimiter is not different from the delimiter / - _

      if (field.code) {
        const code = field.code.toUpperCase().replace(/_/g, '');
        if (field.type === InterfaceIdFieldTypeEnum.FIXED_LENGTH && field.digit) {
          if (Number(field.digit) < code.length) {
            // Trim characters if the digit is shorter than the length of the code
            return code.substring(0, Number(field.digit));
          } else {
            // Increase code length if digit is longer or equal to code length
            const additionalChars = field.emptyValue || '_'; // Use emptyValue or space "_"

            if (field.stringIndexType === InterfaceIdFieldStringIndexTypeEnum.LEFT) {
              // Add emptyValue to the left code
              const paddedElement = code.padStart(Number(field.digit), additionalChars);
              return paddedElement;
            } else if (field.stringIndexType === InterfaceIdFieldStringIndexTypeEnum.RIGHT) {
              // Add emptyValue to the code on the right
              const paddedElement = code.padEnd(Number(field.digit), additionalChars);
              return paddedElement;
            }
          }
        }
        return code;
      }
      return ''; // Returns an empty string if the field 'code' is undefined
    });

    const idCode = formattedElements.join(delimiter);

    return Array.from(idCode);
  };

  const resultGenerateIDCode = generateIDCode(value, delimiter);

  return (
    <Fragment>
      <>
        {resultGenerateIDCode.length === 0 ? (
          <>
            <ErrorOutlineIcon sx={{ fontSize: '16px', color: theme.palette.purple[500] }} />
            <Typography
              variant="body1"
              color={theme.palette.primary.main}
            >
              ID생성규칙을 추가해주세요.
            </Typography>
          </>
        ) : (
          <>
            <Box
              display="flex"
              flexWrap="wrap"
              justifyContent="center"
              alignItems="center"
              paddingX="30px"
            >
              {resultGenerateIDCode.map((char, id) => (
                <Box
                  key={'channel' + char + id}
                  marginY="5px"
                  paddingX="2px"
                >
                  <InterfaceIdCode>
                    <StyledTypography>{char}</StyledTypography>
                  </InterfaceIdCode>
                </Box>
              ))}
            </Box>
          </>
        )}
      </>
    </Fragment>
  );
};

export default PreviewInterfaceCode;
