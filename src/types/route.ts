import { ReactNode } from 'react';

import { UserRoleEnum } from '@/apis/generated/data-contracts';

export interface RouteItem {
  path: string;
  child?: RouteItem[];
  roles?: UserRoleEnum[];
  element: ReactNode;
}
