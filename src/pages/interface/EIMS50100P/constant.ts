import { PropertyDto, PropertyTypeEnum } from '@/apis/generated/data-contracts';
import { paths } from '@/routes/paths';

import { TBreadcrumb } from '@/types/breadcrumb';

export const initExtendedPropertiesData: PropertyDto = {
  label: '',
  key: '',
  value: '',
  type: PropertyTypeEnum.INTERFACE,
};

export const initMessageFieldValue = {
  level: 1,
  sequence: 1,
  physicalName: '',
  logicalName: '',
  decimalSize: '',
  arraySize: '',
  comments: '',
  mask: '',
  defaultValue: '',
  encryption: '',
  additionalProperties: '',
  fieldType: '',
  length: '',
};

export const interfaceCreateBreadcrumbs: TBreadcrumb[] = [
  {
    title: '인터페이스 등록',
    path: paths.interface.create,
  },
];

export const interfaceEditBreadcrumbs: TBreadcrumb[] = [
  {
    title: '통합조회',
    path: paths.integratedInquiry.index,
  },
  {
    title: '인터페이스 편집',
    path: paths.integratedInquiry.interfaceEdit,
  },
];
