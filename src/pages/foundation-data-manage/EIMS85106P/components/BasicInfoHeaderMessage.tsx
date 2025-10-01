import { Box, Typography } from '@mui/material';

import GridItem from '@/components/molecules/gridItem';

import { IBasicInfoCommonHeaderMessageDetail } from '@/pages/foundation-data-manage/EIMS85106P/types';

import { interfaceType as interfaceTypeEnum } from '@/constants/common';
import { FormContainer, FormControlContainer, StyledPageContentSection } from '@/styled/components';
import { StyledFormWrapper } from '@/styled/form';

const BasicInfoCommonHeaderMessage = ({ data, children }: IBasicInfoCommonHeaderMessageDetail) => {
  const {
    interfaceType = '',
    externalAgencyCode = '',
    messageId = '',
    name = '',
    inUse = '',
    comments = '',
    length = '',
    externalAgencyCodeName = '',
  } = data;

  return (
    <StyledPageContentSection>
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Typography variant="contentTitle">기본 정보</Typography>

        {children}
      </Box>

      <StyledFormWrapper>
        <FormContainer>
          <FormControlContainer
            span={2}
            columns={2}
          >
            <GridItem
              sx={{ columnSpan: 1 }}
              label="유형"
              content={interfaceType === '' ? '전체' : interfaceType}
            />
          </FormControlContainer>

          {interfaceType === interfaceTypeEnum.FEP && (
            <FormControlContainer span={2}>
              <GridItem
                sx={{ columnSpan: 1 }}
                label="대외기관명"
                content={
                  externalAgencyCode && externalAgencyCodeName ? (
                    <Box
                      sx={{ display: 'flex', flex: 1, alignItems: 'center', justifyContent: 'flex-start', padding: 3 }}
                    >
                      <Box
                        sx={{
                          backgroundColor: 'red',
                          border: ({ palette }) => `1px solid ${palette.border['02']}`,
                          paddingX: 3,
                          paddingY: 2,
                          borderRadius: 1,
                          marginRight: '10px',
                        }}
                      >
                        <Typography>{externalAgencyCode}</Typography>
                      </Box>

                      <Typography>{externalAgencyCodeName}</Typography>
                    </Box>
                  ) : (
                    '-'
                  )
                }
              />
            </FormControlContainer>
          )}

          <FormControlContainer>
            <GridItem
              label="공통헤더 메시지 ID"
              content={messageId}
            />
          </FormControlContainer>

          <FormControlContainer>
            <GridItem
              label="공통헤더 메시지명"
              content={name}
            />
          </FormControlContainer>

          <FormControlContainer>
            <GridItem
              label="총 길이"
              content={length}
            />
          </FormControlContainer>

          <FormControlContainer>
            <GridItem
              label="사용여부"
              content={inUse}
            />
          </FormControlContainer>

          <FormControlContainer
            span={2}
            columns={1}
          >
            <GridItem
              label="설명"
              content={comments}
            />
          </FormControlContainer>
        </FormContainer>
      </StyledFormWrapper>
    </StyledPageContentSection>
  );
};

export default BasicInfoCommonHeaderMessage;
