import { useRef } from 'react';
import { useFormContext } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

import RefreshIcon from '@mui/icons-material/Refresh';
import { Box, Button, Divider, IconButton, Stack, Tooltip, Typography } from '@mui/material';

import CommonCollapse from '@/components/molecules/commonCollapse';
import MessageInquiryModal from '@/components/organisms/modals/EIMS30105M';

import TabBasicInformation from '@/pages/interface/EIMS50100P-New/components/basicInformation/TabBasicInformation';
import CommonMessage from '@/pages/interface/EIMS50100P-New/components/table/CommonMessage';
import SystemMessageTableForm from '@/pages/interface/EIMS50100P-New/components/table/SystemMessageTableForm';
import TopMessage from '@/pages/interface/EIMS50100P-New/components/table/TopMessage';
import { InterfaceModel, TMessagePath, TSystemPath } from '@/pages/interface/EIMS50100P-New/type';
import { convertBooleanString } from '@/utils/helpers/format';

import { IDialogBaseRef } from '@/types/common';

const ChildTab = ({
  title,
  subTitle,
  messagePath,
  systemPath,
}: {
  title: string;
  subTitle: string;
  messagePath: TMessagePath;
  systemPath: TSystemPath;
}) => {
  const navigate = useNavigate();
  const executeModalRef = useRef<IDialogBaseRef>(null);

  const controlForm = useFormContext<InterfaceModel>();

  const { watch } = controlForm;

  const [system] = watch([`${systemPath}.${messagePath}`]);

  const { useTopMessage, useCommonMessage } = system || {};

  const handleOpenModal = () => {
    executeModalRef.current?.show();
  };

  return (
    <Box>
      <Stack
        justifyContent="space-between"
        alignItems="center"
        marginTop={6}
        marginBottom={3}
      >
        <Typography
          variant="sectionTitle"
          marginBottom={5}
        >
          {title}
        </Typography>
        <Stack
          gap="8px"
          alignItems="center"
        >
          <Button variant="outlined">타겟 요청/응답 메시지 복사</Button>
          <Button
            variant="outlined"
            onClick={handleOpenModal}
          >
            메시지 불러오기
          </Button>
          <Button disabled>매핑하기</Button>
          <Tooltip title="초기화">
            <IconButton sx={{ width: '28px', height: '28px' }}>
              <RefreshIcon sx={{ height: '18px', width: '18px' }} />
            </IconButton>
          </Tooltip>
        </Stack>
      </Stack>

      <CommonCollapse title={subTitle}>
        <TabBasicInformation
          messagePath={messagePath}
          systemPath={systemPath}
        />
      </CommonCollapse>

      <Box marginTop={5}>
        {convertBooleanString(useCommonMessage) && (
          <CommonMessage
            messagePath={messagePath}
            systemPath={systemPath}
          />
        )}

        {convertBooleanString(useTopMessage) && (
          <TopMessage
            messagePath={messagePath}
            systemPath={systemPath}
          />
        )}

        {(convertBooleanString(useCommonMessage) || convertBooleanString(useTopMessage)) && (
          <Divider sx={{ marginTop: 5 }} />
        )}

        <SystemMessageTableForm
          systemPath={systemPath}
          messagePath={messagePath}
        />
      </Box>

      <MessageInquiryModal
        modalRef={executeModalRef}
        handleSubmit={(data) => {
          console.log('MessageInquiryModal EIMS30105M', data);
        }}
      />
    </Box>
  );
};

export default ChildTab;
