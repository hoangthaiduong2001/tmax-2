import { Typography } from '@mui/material';

import GridItem from '@/components/molecules/gridItem';

import { GetUserDataDto } from '@/apis/generated/data-contracts';
import { roleEnumToString } from '@/pages/user-manage/EIMS90100P/const';

import { booleanStringOptions } from '@/constants/common';
import { FormContainer, FormControlContainer, StyledPageContentSection } from '@/styled/components';
import { ControlWrapper } from '@/styled/form';

const ViewDetail = ({ userInfo }: { userInfo?: GetUserDataDto }) => {
  return (
    <>
      <StyledPageContentSection>
        <Typography variant="contentTitle">기본 정보</Typography>
        <FormContainer
          columns={2}
          marginTop={4}
        >
          <FormControlContainer>
            <GridItem
              label="사용자 ID"
              content={userInfo?.id}
            />
          </FormControlContainer>
          <FormControlContainer>
            <GridItem
              label="사용자 유형"
              content={userInfo?.role ? roleEnumToString[userInfo?.role] : ''}
            />
          </FormControlContainer>
          <FormControlContainer>
            <GridItem
              label="비밀번호"
              content={
                <ControlWrapper sx={{ width: '100%', opacity: 0.5 }}>편집에서 초기화 가능합니다.</ControlWrapper>
              }
            />
          </FormControlContainer>
          <FormControlContainer>
            <GridItem
              label="비밀번호 확인"
              content={
                <ControlWrapper sx={{ width: '100%', opacity: 0.5 }}>편집에서 초기화 가능합니다.</ControlWrapper>
              }
            />
          </FormControlContainer>
          <FormControlContainer>
            <GridItem
              label="사용자명"
              content={userInfo?.name}
            />
          </FormControlContainer>
          <FormControlContainer>
            <GridItem
              label="이메일"
              content={userInfo?.email}
            />
          </FormControlContainer>
          <FormControlContainer>
            <GridItem
              label="연락처"
              content={userInfo?.contactNumber}
            />
          </FormControlContainer>
          <FormControlContainer>
            <GridItem
              label="휴대폰 번호"
              content={userInfo?.phoneNumber}
            />
          </FormControlContainer>
          <FormControlContainer>
            <GridItem
              label="회사명"
              content={userInfo?.companyName}
            />
          </FormControlContainer>
          <FormControlContainer>
            <GridItem
              label="부서명/직책"
              content={`${userInfo?.partName ?? '-'}/${userInfo?.positionName ?? '-'}`}
            />
          </FormControlContainer>
        </FormContainer>
      </StyledPageContentSection>

      {/* Account Information */}
      <StyledPageContentSection marginTop>
        <Typography variant="contentTitle">계정 정보</Typography>
        <FormContainer
          columns={2}
          marginTop={4}
        >
          <FormControlContainer>
            <GridItem
              label="사용여부"
              content={userInfo?.inUse ? booleanStringOptions[0].label : booleanStringOptions[1].label}
            />
          </FormControlContainer>
          <FormControlContainer>
            <GridItem
              label="잠금여부"
              content={userInfo?.isLocked ? booleanStringOptions[0].label : booleanStringOptions[1].label}
            />
          </FormControlContainer>
        </FormContainer>
      </StyledPageContentSection>
    </>
  );
};

export default ViewDetail;
