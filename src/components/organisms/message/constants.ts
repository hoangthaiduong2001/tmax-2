import { MessageFieldDto } from '@/apis/generated/data-contracts';

import { IOption } from '@/types/common';
import { ITableViewColumnOption } from '@/types/tableView';

const basicInfoThirdBlock: IOption<string>[] = [
  {
    label: '업무 시스템 코드',
    value: 'businessSystemCode',
  },
  {
    label: '공통메시지 사용여부',
    value: 'commonMessages',
  },
  {
    label: '상위메시지 사용여부',
    value: 'parentMessages',
  },
];

const messageDetailColumns: ITableViewColumnOption<MessageFieldDto>[] = [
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
    field: 'repeatType',
    label: '반복타입',
    type: 'text',
  },
  {
    field: 'arraySize',
    label: '반복횟수',
    type: 'text',
  },
  {
    field: 'mask',
    label: '마스킹',
    type: 'text',
    valueRenderAs: (rowData) => (rowData.mask ? 'Y' : 'N'),
  },
  {
    field: 'encryption',
    label: '필드암호화',
    type: 'text',
    valueRenderAs: (rowData) => (rowData.encryption ? 'Y' : 'N'),
  },
  {
    field: 'metaCheck',
    label: '메타체크',
    type: 'text',
    valueRenderAs: (rowData) => (rowData.include ? JSON.stringify(rowData.include) : '-'),
  },
];

export { basicInfoThirdBlock, messageDetailColumns };
