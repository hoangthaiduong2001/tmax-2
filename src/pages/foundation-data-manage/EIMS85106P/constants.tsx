import { TMessageFieldDto } from '@/components/organisms/commonMessageTableForm/type';

import { SaveMessageFieldRequestFieldTypeEnum } from '@/apis/generated/data-contracts';
import { paths } from '@/routes/paths';

import { TBreadcrumb } from '@/types/breadcrumb';
import { ITableViewColumnOption } from '@/types/tableView';

export const commonHeaderMessageDetailBreadcrumbs: TBreadcrumb[] = [
  {
    title: '기초정보관리',
    path: paths.basicInformation.index,
  },
  {
    title: '공통헤더 메시지 관리',
    path: paths.basicInformation.commonHeaderMessage.index,
  },
  {
    title: '공통헤더  메시지 상세',
    path: paths.basicInformation.commonHeaderMessage.detail,
  },
];

export const commonHeaderMessageEditBreadcrumbs: TBreadcrumb[] = [
  {
    title: '기초정보관리',
    path: paths.basicInformation.index,
  },
  {
    title: '공통헤더 메시지 관리',
    path: paths.basicInformation.commonHeaderMessage.index,
  },
  {
    title: '공통헤더 메시지 편집',
    path: paths.basicInformation.commonHeaderMessage.edit,
  },
];

export const fieldTypeDropdownOption = Object.keys(SaveMessageFieldRequestFieldTypeEnum)
  .map((item) => {
    return {
      label: item,
      value: SaveMessageFieldRequestFieldTypeEnum[item],
    };
  })
  .reverse();

export const columnOptionsDetailHeaderMessage: ITableViewColumnOption<TMessageFieldDto>[] = [
  {
    field: 'level',
    label: 'Lv',
    type: 'text',
    isSticky: true,
    width: 40,
  },
  {
    field: 'physicalName',
    label: '물리명',
    type: 'text',
    isSticky: true,
    width: 120,
  },
  {
    field: 'logicalName',
    label: '논리명',
    type: 'text',
    isSticky: true,
    width: 120,
  },
  {
    field: 'fieldType',
    label: '타입',
    isSticky: true,
    width: 110,
  },
  {
    field: 'length',
    label: '길이',
    type: 'text',
    isSticky: true,
    width: 70,
  },

  {
    field: 'decimalSize',
    label: '소수',
    type: 'text',
    isSticky: true,
    width: 70,
  },
  {
    field: 'defaultValue',
    label: '기본값',
    type: 'text',
    isSticky: true,
    width: 70,
  },
  {
    field: 'comments',
    label: '반복타입',
    type: 'text',
    width: 140,
  },
  {
    field: 'arraySize',
    label: '반복횟수',
    type: 'text',
    width: 140,
  },
  {
    field: 'mask',
    label: '마스킹',
    type: 'text',
    width: 120,
  },
  {
    field: 'encryption',
    label: '필드암호화',
    type: 'text',
    width: 110,
  },

  {
    field: 'include',
    label: '메타체크',
    type: 'text',
    width: 120,
  },
];
