import { Box, Chip, Typography } from '@mui/material';

import { TTabLabelProps } from '@/components/organisms/modals/EIMS30109M/types';

import { CheckCircleFulfillIcon, CheckOutlineCircleIcon } from '@/assets/icons';

const TabLabel = ({ title, isActive, isCompleted }: TTabLabelProps) => {
  // isCompleted = true;
  return (
    <Box
      display="flex"
      gap={2}
      alignItems="center"
      justifyContent="center"
      sx={({ palette }) => ({
        color: isActive ? palette.text.primary : palette.text.secondary,
      })}
    >
      {isCompleted && !isActive ? <CheckCircleFulfillIcon /> : <CheckOutlineCircleIcon />}
      <Typography
        variant="tabTag"
        color={({ palette }) => (isActive ? palette.text.primary : palette.text.secondary)}
      >
        {title}
      </Typography>
      <Chip
        variant="filled"
        label={isCompleted ? '완료' : '미완료'}
        disabled={!isCompleted}
        color="primary"
        sx={(theme) => ({
          opacity: '1 !important',
          fontWeight: theme.typography.fontWeightMedium,
          display: isActive ? 'none' : undefined,
        })}
      />
    </Box>
  );
};
export default TabLabel;
