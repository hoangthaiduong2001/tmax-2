import { StatesEnum } from '@/apis/generated/data-contracts';
import {
  CmHeaderMessageFilterFormType,
  CommonHeaderMessageTableDto,
} from '@/pages/foundation-data-manage/EIMS85100P/types';
import { paths } from '@/routes/paths';

import { interfaceTypeOptions } from '@/constants/common';
import { TBreadcrumb } from '@/types/breadcrumb';
import { IOption } from '@/types/common';
import { ITableViewColumnOption } from '@/types/tableView';

export const cmHeaderMessageListBreadcrumbs: TBreadcrumb[] = [
  {
    title: '기초정보관리',
    path: paths.basicInformation.commonHeaderMessage.index,
  },
  {
    title: '공통헤더 메시지 관리',
    path: paths.basicInformation.commonHeaderMessage.index,
  },
];

export const conditionOptions: IOption[] = [
  {
    label: '공통헤더메시지명',
    value: 'name',
  },
  {
    label: '공통헤더메시지ID',
    value: 'messageId',
  },
  {
    label: '작성자',
    value: 'creator',
  },
];

export const CmHeaderMessageFilterFormDefaultValue: CmHeaderMessageFilterFormType = {
  externalAgencyCode: {
    name: '',
    code: '',
  },
  dropdownName: 'name',
  dropdownValue: '',
  interfaceType: interfaceTypeOptions[0].value,
  inUse: true,
  states: [StatesEnum.SAVED, StatesEnum.REGISTERED],
};

export const CommonHeaderMessageColumnOptions: ITableViewColumnOption<CommonHeaderMessageTableDto>[] = [
  {
    field: 'interfaceType',
    label: '유형',
    width: 115,
    sortable: false,
  },
  {
    field: 'messageId',
    label: '공통헤더 메시지 ID',
    sortable: true,
  },
  {
    field: 'name',
    label: '공통헤더 메시지명',
    sortable: true,
  },
  {
    field: 'externalAgencyCode',
    label: '대외기관명',
    sortable: false,
  },
  {
    field: 'comments',
    label: '설명',
    sortable: false,
  },
  {
    field: 'state',
    label: '진행상태',
    sortable: false,
  },
  {
    field: 'inUse',
    label: '사용여부',
    sortable: false,
  },
  {
    field: 'creator',
    label: '작성자',
    sortable: true,
    valueRenderAs(rowData) {
      return rowData?.creator?.name;
    },
  },
  {
    field: 'creationDate',
    label: '작성일',
    sortable: true,
  },
];

export enum EInUse {
  'true' = '사용',
  'false' = '미사용',
  'none' = '-',
}

export const progressStatusOptions: IOption[] = [
  { label: '전체', value: 'all' },
  {
    label: '저장완료',
    value: 'SAVED',
  },
  {
    label: '등록완료',
    value: 'REGISTERED',
  },
];
