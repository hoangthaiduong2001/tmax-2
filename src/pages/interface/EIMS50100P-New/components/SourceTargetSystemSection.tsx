import { SyntheticEvent, useState } from 'react';

import { Box, Tabs } from '@mui/material';

import ParentTab from '@/pages/interface/EIMS50100P-New/components/tab/ParentTab';
import { EParentTabType } from '@/pages/interface/EIMS50100P-New/constant';
import { StyledTab } from '@/pages/interface/EIMS50100P-New/styled';

const SourceTargetSystemSection = () => {
  const [activeTab, setActiveTab] = useState(0);

  const handleChangeTab = (event: SyntheticEvent, index: number) => {
    setActiveTab(index);
  };

  return (
    <Box
      marginTop={5}
      bgcolor="white"
    >
      <Tabs
        value={activeTab}
        onChange={handleChangeTab}
        variant="fullWidth"
        sx={{ height: '38px' }}
      >
        <StyledTab label="소스" />
        <StyledTab label="타겟" />
      </Tabs>

      {activeTab === 0 ? (
        <ParentTab
          type={EParentTabType.RESOURCE}
          key={`SourceTargetSystemSection_${EParentTabType.RESOURCE}`}
        />
      ) : (
        <ParentTab
          type={EParentTabType.TARGET}
          key={`SourceTargetSystemSection_${EParentTabType.TARGET}`}
        />
      )}
    </Box>
  );
};

export default SourceTargetSystemSection;
