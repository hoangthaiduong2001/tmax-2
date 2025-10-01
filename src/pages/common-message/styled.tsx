import { styled } from '@mui/material/styles';
import Tooltip, { TooltipProps } from '@mui/material/Tooltip';

export const StyledTooltip = styled(({ className, ...props }: TooltipProps) => (
  <Tooltip
    {...props}
    classes={{ popper: className }}
  />
))(({ theme }) => ({
  '& .MuiTooltip-tooltip': {
    marginTop: '15px !important',
    marginLeft: '15px !important',
    backgroundColor: theme.palette.neutralDark['800'],
  },
}));
