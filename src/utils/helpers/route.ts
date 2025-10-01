import { IPlainObject } from '@/types/common';

export const getRoute = (path: string, params: IPlainObject, prefix = ':') => {
  let newPath = path;
  Object.entries(params).forEach(([key, value]) => {
    newPath = newPath.replace(prefix + key, value);
  });
  return newPath;
};
