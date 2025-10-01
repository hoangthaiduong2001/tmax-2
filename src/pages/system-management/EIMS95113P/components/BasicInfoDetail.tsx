import { Box, Typography } from '@mui/material';

import GridItem from '@/components/molecules/gridItem';

import { ExtensionPropertyDto } from '@/apis/generated/data-contracts';
import { resourceTypeOptions } from '@/pages/system-management/EIMS95113P/const';
import { StyledComponentWrapper, StyledFormWrapper } from '@/pages/system-management/EIMS95113P/styled';

import { allDropdownOptions } from '@/constants/common';
import { FormContainer, FormControlContainer } from '@/styled/components';

const BasicInfoDetail = ({ data }: { data?: ExtensionPropertyDto }) => {
  return (
    <StyledComponentWrapper>
      <Box>
        <Typography variant="contentTitle">기본 정보</Typography>
      </Box>

      <StyledFormWrapper>
        <FormContainer>
          <FormControlContainer>
            <GridItem
              label="리소스"
              content={resourceTypeOptions.find((item) => item.value === data?.resourceType)?.label}
            />
          </FormControlContainer>

          <FormControlContainer>
            <GridItem
              label="유형"
              content={data?.interfaceTypeName === undefined ? allDropdownOptions.label : data?.interfaceTypeName}
            />
          </FormControlContainer>

          <FormControlContainer>
            <GridItem
              label="처리구분"
              content={data?.handlingTypeName === undefined ? allDropdownOptions.label : data?.handlingTypeName}
            />
          </FormControlContainer>

          <FormControlContainer>
            <GridItem
              label="처리방식"
              content={data?.responseTypeName === undefined ? allDropdownOptions.label : data?.responseTypeName}
            />
          </FormControlContainer>

          <FormControlContainer>
            <GridItem
              label="정렬순서"
              content={data?.priority}
            />
          </FormControlContainer>

          <FormControlContainer>
            <GridItem
              label="설명"
              content={data?.comments}
            />
          </FormControlContainer>
        </FormContainer>
      </StyledFormWrapper>
    </StyledComponentWrapper>
  );
};

export default BasicInfoDetail;
