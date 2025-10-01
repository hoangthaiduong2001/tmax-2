import { InterfaceIdFieldStringIndexTypeEnum, InterfaceIdFieldTypeEnum } from '@/apis/generated/data-contracts';
import { paths } from '@/routes/paths';

import { TBreadcrumb } from '@/types/breadcrumb';
import { DropdownOptionType } from '@/types/common';

export const systemManagementBreadcrumb: TBreadcrumb[] = [
  {
    title: '시스템 관리',
    path: paths.system.index,
  },
  {
    title: '인터페이스 ID 설정',
    path: paths.system.interfaceId,
  },
];

export const typeInterfaceIdOption: DropdownOptionType[] = [
  {
    label: '고정 길이',
    value: InterfaceIdFieldTypeEnum.FIXED_LENGTH,
  },
  {
    label: '가변 길이',
    value: InterfaceIdFieldTypeEnum.VARIABLE,
  },
  {
    label: '고정값',
    value: InterfaceIdFieldTypeEnum.FIXED_VALUE,
  },
];

export const stringIndexOption: DropdownOptionType[] = [
  { value: InterfaceIdFieldStringIndexTypeEnum.LEFT, label: '왼쪽부터' },
  { value: InterfaceIdFieldStringIndexTypeEnum.RIGHT, label: '오른쪽부터' },
];

export const fillEmptySpace = [
  { value: 'leftFill', label: '왼쪽 채우기' },
  { value: 'rightFill', label: '오른쪽 채우기' },
];

export const initCreateInterfaceValue = {
  code: '',
  digit: '',
  stringIndex: '',
  fillEmptySpace: '',
  emptyPlaceValue: '',
};
