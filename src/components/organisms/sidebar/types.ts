import { ReactNode } from 'react';

export type TMenu = {
  path?: string;
  label: string;
  icon?: ReactNode;
  child?: TMenu[];
  id: string;
};
