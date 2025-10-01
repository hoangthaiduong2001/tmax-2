import { paths } from '@/routes/paths';

import { TBreadcrumb } from '@/types/breadcrumb';

export const metaDetailBreadcrumb: TBreadcrumb[] = [
  {
    title: '메타',
    path: paths.meta.index,
  },
  {
    title: '메타 상세',
    path: paths.meta.detail,
  },
];

export const metaDetailFields = [
  {
    label: '물리명',
    fieldName: 'physicalName',
  },
  {
    label: '논리명',
    fieldName: 'logicalName',
  },
  {
    label: '타입',
    fieldName: 'fieldType',
  },
  {
    label: '길이',
    fieldName: 'length',
  },
  {
    label: '소수',
    fieldName: 'decimalSize',
  },
  {
    label: '기본값',
    fieldName: 'defaultValue',
  },
  {
    label: '설명',
    fieldName: 'comments',
  },
  {
    label: '도메인 물리명',
    fieldName: 'domainPhysicalName',
  },
  {
    label: '도메인 논리명',
    fieldName: 'domainLogicalName',
  },
  {
    label: '도메인 그룹',
    fieldName: 'domainGroup',
  },
];

export const metaChangeHistoryFields = [
  {
    label: '승인일시',
    fieldName: 'approvalDate',
  },
  {
    label: '담당자',
    fieldName: 'approvalUser',
  },
  {
    label: '요청일시',
    fieldName: 'requestDate',
  },
  {
    label: '담당자',
    fieldName: 'requestUser',
  },
  {
    label: '최초요청일시',
    fieldName: 'firstRequestDate',
  },
  {
    label: '담당자',
    fieldName: 'firstRequestUser',
  },
];
