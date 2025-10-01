import { Close, Info, Warning } from '@mui/icons-material';
import { IconButton } from '@mui/material';
import { closeSnackbar, enqueueSnackbar, OptionsObject, SnackbarKey } from 'notistack';

import { StyledAlertWrapper, StyledMessage, StyledSubMessage } from '@/utils/alert/styled';
import { AlertType, CustomAlertMapType, CustomAlertStyle } from '@/utils/alert/types';

import theme from '@/theme';

const severeStyled: CustomAlertStyle = {
  backgroundColor: theme.palette.red[500],
  color: theme.palette.neutralLight[0],
};

const criticalStyled: CustomAlertStyle = {
  backgroundColor: theme.palette.orange[500],
  color: theme.palette.neutralDark[800],
};

const warningStyled: CustomAlertStyle = {
  backgroundColor: theme.palette.yellow[500],
  color: theme.palette.neutralDark[800],
};

const infoStyled: CustomAlertStyle = {
  backgroundColor: theme.palette.green[500],
  color: theme.palette.neutralDark[800],
};

const customSeverityMap: CustomAlertMapType = {
  Severe: { variant: 'severe', customStyled: severeStyled },
  Critical: { variant: 'critical', customStyled: criticalStyled },
  Warning: { variant: 'warning', customStyled: warningStyled },
  Info: { variant: 'info', customStyled: infoStyled },
};

export const Alert = (message: string, severity: AlertType, subMessage?: string) => {
  const { customStyled } = customSeverityMap[severity] || customSeverityMap.Info;

  const snackbarOptions: OptionsObject = {
    autoHideDuration: 5000,
    content: (key: SnackbarKey) => (
      <StyledAlertWrapper style={{ backgroundColor: customStyled?.backgroundColor, color: customStyled?.color }}>
        {severity === 'Severe' ? <Warning /> : <Info />}
        <StyledMessage>{message}</StyledMessage>
        <StyledSubMessage>{subMessage}</StyledSubMessage>
        <IconButton
          style={{ color: customStyled?.color }}
          onClick={() => closeSnackbar(key)}
        >
          <Close />
        </IconButton>
      </StyledAlertWrapper>
    ),
  };

  enqueueSnackbar(message, snackbarOptions);
};
