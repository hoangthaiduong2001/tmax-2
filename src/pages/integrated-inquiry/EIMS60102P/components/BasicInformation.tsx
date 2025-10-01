import GridItem from '@/components/molecules/gridItem';

import { IInterfaceDetail } from '@/pages/integrated-inquiry/EIMS60102P/types';

import { FormContainer, FormControlContainer } from '@/styled/components';

const BasicInformation = ({ data }: { data: IInterfaceDetail }) => {
  return (
    <FormContainer columns={3}>
      <FormControlContainer>
        <GridItem
          label="채널코드"
          content={data.channelCode || '-'}
        />
      </FormControlContainer>

      <FormControlContainer>
        <GridItem
          label="화면일련번호"
          content={data.serialNumber || '-'}
        />
      </FormControlContainer>

      <FormControlContainer>
        <GridItem
          label="버전"
          content={data.version || '-'}
        />
      </FormControlContainer>

      <FormControlContainer>
        <GridItem
          label="인터페이스명"
          content={data.interfaceId || '-'}
        />
      </FormControlContainer>

      <FormControlContainer span={2}>
        <GridItem
          label="설명"
          content={data.comments || '-'}
        />
      </FormControlContainer>

      <FormControlContainer>
        <GridItem
          label="유형"
          content={data?.basicInfo?.interfaceType || '-'}
        />
      </FormControlContainer>

      <FormControlContainer>
        <GridItem
          label="처리구분"
          content={data?.basicInfo?.handlingType || '-'}
        />
      </FormControlContainer>

      <FormControlContainer>
        <GridItem
          label="처리방식"
          content={data?.basicInfo?.responseType || '-'}
        />
      </FormControlContainer>

      {(data.ExtendedProperties || []).map((item) => (
        <FormControlContainer
          span={3}
          key={item.label}
        >
          <GridItem
            label={item.label}
            content={item.value || '-'}
          />
        </FormControlContainer>
      ))}
    </FormContainer>
  );
};

export default BasicInformation;
