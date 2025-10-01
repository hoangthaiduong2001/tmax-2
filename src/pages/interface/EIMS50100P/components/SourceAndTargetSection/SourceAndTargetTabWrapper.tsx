import { Box } from '@mui/material';

interface ISourceAndTargetTabWrapper {
  children?: React.ReactNode;
  index: number;
  value: number;
}

const SourceAndTargetTabWrapper = ({ children, index, value }: ISourceAndTargetTabWrapper) => {
  return (
    <Box
      component="div"
      hidden={value !== index}
    >
      {value === index && <Box padding="16px">{children}</Box>}
    </Box>
  );
};

export default SourceAndTargetTabWrapper;
