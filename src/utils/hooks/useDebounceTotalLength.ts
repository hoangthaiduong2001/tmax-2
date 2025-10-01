import { useEffect, useState } from 'react';

import { IPlainObject } from '@/types/common';

const useDebounceTotalLength = <TValue extends IPlainObject>(initValue: TValue[], delays = 500) => {
  const [value, setValue] = useState('');

  useEffect(() => {
    const handler = setTimeout(() => {
      let totalLength = 0;
      if (!initValue) {
        setValue('');
        return;
      }

      for (let i = 0; i < initValue?.length; i++) {
        const lengthValue = initValue[i]?.length;
        if (lengthValue === '') {
          continue;
        }

        if (new RegExp(/^[0-9]+$/).test(lengthValue)) {
          totalLength += +(lengthValue || 0);
          continue;
        }
      }

      setValue(totalLength ? totalLength.toString() : '');
    }, delays);

    return () => {
      clearTimeout(handler);
    };
  }, [JSON.stringify(initValue)]);

  return value;
};

export default useDebounceTotalLength;
