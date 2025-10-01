import { Box } from '@mui/material';

interface ISourceAndTargetTabWrapper {
  children?: React.ReactNode;
  index: number;
  value: number;
}

const TabWrapper = ({ children, index, value }: ISourceAndTargetTabWrapper) => {
  return (
    <Box
      component="div"
      hidden={value !== index}
    >
      {value === index && <Box>{children}</Box>}
    </Box>
  );
};

export default TabWrapper;
