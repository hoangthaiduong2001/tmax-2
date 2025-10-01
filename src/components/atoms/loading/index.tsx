import { CircularProgress } from '@mui/material';

import { LoadingPage, SpinLoader } from '@/components/atoms/loading/styled';

const Loader = ({ isFullScreen = false, size = 40 }: { isFullScreen?: boolean; size?: number }) => {
  if (isFullScreen) {
    return (
      <LoadingPage>
        <SpinLoader />
      </LoadingPage>
    );
  }

  return <CircularProgress size={size} />;
};

export default Loader;
