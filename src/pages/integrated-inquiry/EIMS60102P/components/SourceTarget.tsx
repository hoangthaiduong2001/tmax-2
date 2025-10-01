import { SyntheticEvent, useState } from 'react';

import { Box, Tab, Tabs } from '@mui/material';

import { BusinessSystemDetailDto } from '@/apis/generated/data-contracts';
import ParentTab from '@/pages/integrated-inquiry/EIMS60102P/components/ParentTab';
import { IInterfaceDetail } from '@/pages/integrated-inquiry/EIMS60102P/types';

const SourceTarget = ({ data }: { data: IInterfaceDetail }) => {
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
      >
        <Tab label="소스" />
        <Tab label="타겟" />
      </Tabs>

      {activeTab === 0 ? (
        <ParentTab data={data.sourceSystem || ({} as BusinessSystemDetailDto)} />
      ) : (
        <ParentTab data={data.targetSystem || ({} as BusinessSystemDetailDto)} />
      )}
    </Box>
  );
};

export default SourceTarget;
