import { Typography } from '@mui/material';

import { InterfaceStatisticsDto } from '@/apis/generated/data-contracts';
import { DetailStackWrapper, LabelStack, LinearProgressWrapper } from '@/pages/dashboard/EIMS20100P/components/styled';
import { navigateState } from '@/pages/dashboard/EIMS20100P/const';

const ChartLegendApprover = ({
  data,
  onNavigate,
}: {
  data: InterfaceStatisticsDto;
  onNavigate: (state: string[]) => void;
}) => {
  const { approvalComplete = 0, approvalInProgress = 0, total = 0 } = data;
  const progressBarValue = (approvalComplete / total) * 100;

  return (
    <>
      <LinearProgressWrapper
        variant="buffer"
        value={progressBarValue}
        valueBuffer={0}
      />

      <DetailStackWrapper>
        <LabelStack
          color={(theme) => theme.palette.blue[500]}
          onClick={() => onNavigate(navigateState.stateComplete)}
        >
          <Typography
            color={(theme) => theme.palette.neutralLight[800]}
            flex={1}
          >
            결재완료
          </Typography>

          {approvalComplete}
        </LabelStack>

        <LabelStack
          color={(theme) => theme.palette.red[500]}
          onClick={() => onNavigate(navigateState.stateProgressApproval)}
        >
          <Typography
            color={(theme) => theme.palette.neutralLight[800]}
            flex={1}
          >
            결재진행중
          </Typography>

          {approvalInProgress}
        </LabelStack>
      </DetailStackWrapper>
    </>
  );
};

export default ChartLegendApprover;
