import { useState } from 'react';

import { Box, Tabs } from '@mui/material';

import SourceAndTargetTabWrapper from '@/pages/interface/EIMS50100P/components/SourceAndTargetSection/SourceAndTargetTabWrapper';
import SourceTab from '@/pages/interface/EIMS50100P/components/SourceAndTargetSection/SourceTab';
import TargetTab from '@/pages/interface/EIMS50100P/components/SourceAndTargetSection/TargetTab';
import { StyledTab } from '@/pages/interface/EIMS50100P/styled';
import { IControl } from '@/pages/interface/EIMS50100P/type';

const SourceAndTargetSection = ({ controlForm, openMappingModal }: IControl) => {
  const [tabIndex, setTabIndex] = useState(0);

  const handleChangeTab = (_event: React.SyntheticEvent, newValue: number) => {
    setTabIndex(newValue);
  };

  return (
    <Box
      marginTop={5}
      bgcolor="white"
    >
      <Tabs
        value={tabIndex}
        onChange={handleChangeTab}
        variant="fullWidth"
      >
        <StyledTab label="소스" />
        <StyledTab label="타겟" />
      </Tabs>

      <SourceAndTargetTabWrapper
        value={tabIndex}
        index={0}
      >
        <SourceTab
          controlForm={controlForm}
          openMappingModal={openMappingModal}
        />
      </SourceAndTargetTabWrapper>
      <SourceAndTargetTabWrapper
        value={tabIndex}
        index={1}
      >
        <TargetTab
          controlForm={controlForm}
          openMappingModal={openMappingModal}
        />
      </SourceAndTargetTabWrapper>
    </Box>
  );
};

export default SourceAndTargetSection;
