import { ComponentType, lazy, Suspense } from 'react';

import Loader from '@/components/atoms/loading';

import { IPlainObject } from '@/types/common';

const withLazyLoad = (importFunc: () => Promise<{ default: ComponentType<unknown> }>) => {
  const LazyComponent = lazy(importFunc);

  return (props: IPlainObject) => (
    <Suspense
      fallback={
        <>
          <Loader isFullScreen />
        </>
      }
    >
      <LazyComponent {...props} />
    </Suspense>
  );
};

export default withLazyLoad;
