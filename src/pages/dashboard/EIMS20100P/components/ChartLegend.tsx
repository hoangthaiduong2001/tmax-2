import { Typography } from '@mui/material';

import { InterfaceStatisticsDto } from '@/apis/generated/data-contracts';
import { DetailStackWrapper, LabelStack, LinearProgressWrapper } from '@/pages/dashboard/EIMS20100P/components/styled';
import { navigateState } from '@/pages/dashboard/EIMS20100P/const';

const ChartLegend = ({
  data = {},
  onNavigate,
}: {
  data: InterfaceStatisticsDto;
  onNavigate: (state: string[]) => void;
}) => {
  const { deployed = 0, inProgress = 0, deployError = 0, total = 0 } = data;
  const progressBarValue = (deployed / total) * 100;
  const bufferBarValue = ((deployed + inProgress) / total) * 100;

  return (
    <>
      <LinearProgressWrapper
        variant="buffer"
        value={progressBarValue}
        valueBuffer={bufferBarValue}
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
            배포완료
          </Typography>

          {deployed}
        </LabelStack>

        <LabelStack
          color={(theme) => theme.palette.neutralLight[300]}
          onClick={() => onNavigate(navigateState.stateProceedingUser)}
        >
          <Typography
            color={(theme) => theme.palette.neutralLight[800]}
            flex={1}
          >
            진행중
          </Typography>

          {inProgress}
        </LabelStack>

        <LabelStack
          color={(theme) => theme.palette.red[500]}
          onClick={() => onNavigate(navigateState.stateError)}
        >
          <Typography
            color={(theme) => theme.palette.neutralLight[800]}
            flex={1}
          >
            배포오류
          </Typography>

          {deployError}
        </LabelStack>
      </DetailStackWrapper>
    </>
  );
};

export default ChartLegend;
