import { SyntheticEvent, useMemo, useState } from 'react';

import { Box, Tab, Tabs, Typography } from '@mui/material';

import SearchInputWithModal from '@/components/molecules/formControls/SearchInputWithModal';
import GridItem from '@/components/molecules/gridItem';

import { BusinessSystemDetailDto } from '@/apis/generated/data-contracts';
import ChildTab from '@/pages/integrated-inquiry/EIMS60102P/components/ChildTab';

import { FormContainer, FormControlContainer } from '@/styled/components';

const ParentTab = ({ data }: { data: BusinessSystemDetailDto }) => {
  const [activeTab, setActiveTab] = useState(0);

  const isPropertiesOdd = useMemo(() => (data?.propertyList?.length as number) % 2 !== 0, [data?.propertyList]);

  const handleChangeTab = (event: SyntheticEvent, index: number) => {
    setActiveTab(index);
  };

  return (
    <Box padding={5}>
      <Typography
        variant="contentTitle"
        marginBottom={5}
      >
        소스 기본정보
      </Typography>

      <FormContainer columns={2}>
        <FormControlContainer span={2}>
          <SearchInputWithModal
            label="업무시스템 코드"
            value={data?.code || '-'}
            description={data?.fullName || '시스템 코드를 검색하면 코드가 입력됩니다.'}
            readOnly
          />
        </FormControlContainer>

        {data?.propertyList?.length ? (
          data?.propertyList?.map((item, idx) => (
            <FormControlContainer
              span={isPropertiesOdd && idx === (data?.propertyList?.length as number) - 1 ? 2 : 1}
              key={item.label}
            >
              <GridItem
                label={item.label as string}
                content={item.value || '-'}
              />
            </FormControlContainer>
          ))
        ) : (
          <></>
        )}
      </FormContainer>

      <Box
        marginTop={5}
        bgcolor="white"
      >
        <Tabs
          value={activeTab}
          onChange={handleChangeTab}
          TabIndicatorProps={{
            style: {
              backgroundColor: 'gray',
            },
          }}
          textColor="secondary"
        >
          <Tab label="요청메시지" />
          <Tab label="응답메시지" />
        </Tabs>

        {activeTab === 0 ? (
          <ChildTab
            title="요청메시지"
            subTitle="요청메시지 기본정보"
            data={data?.requestMessage}
            code={data?.code}
            name={data?.fullName}
          />
        ) : (
          <ChildTab
            title="응답메시지"
            subTitle="응답메시지 기본정보"
            data={data?.responseMessage}
            code={data?.code}
            name={data?.fullName}
          />
        )}
      </Box>
    </Box>
  );
};

export default ParentTab;
