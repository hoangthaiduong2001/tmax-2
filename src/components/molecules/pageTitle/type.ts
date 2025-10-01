import { TBreadcrumb } from '@/types/breadcrumb';

export type PageTitleType = {
  breadcrumbs: TBreadcrumb[];
  title: string;
  isShowBackIcon?: boolean;
};
