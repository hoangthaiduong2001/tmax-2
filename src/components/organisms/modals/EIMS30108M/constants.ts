import { MessageFieldDto, MessageFieldFieldTypeEnum } from '@/apis/generated/data-contracts';

import { ITableViewColumnOption } from '@/types/tableView';

export const columnCommonHeaderMessageOptions: ITableViewColumnOption<MessageFieldDto>[] = [
  {
    field: 'sequence',
    label: 'No',
    type: 'text',
    width: 50,
    isSticky: true,
  },
  {
    field: 'level',
    label: '레벨',
    type: 'text',
    width: 50,
    isSticky: true,
  },
  {
    field: 'physicalName',
    label: '물리명',
    isSticky: true,
  },
  {
    field: 'logicalName',
    label: '논리명',
    isSticky: true,
  },
  {
    field: 'fieldType',
    label: '타입',
    isSticky: true,
  },
  {
    field: 'length',
    label: '길이',
    isSticky: true,
  },
  {
    field: 'decimalSize',
    label: '소수',
    isSticky: true,
    width: 70,
  },
  {
    field: 'defaultValue',
    label: '기본값',
    type: 'text',
    isSticky: true,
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
];

export const columnMessageOptions: ITableViewColumnOption<MessageFieldDto>[] = [
  {
    field: 'sequence',
    label: 'No',
    type: 'text',
    width: 50,
  },
  {
    field: 'level',
    label: '레벨',
    type: 'text',
    width: 50,
  },
  {
    field: 'physicalName',
    label: '물리명',
  },
  {
    field: 'logicalName',
    label: '논리명',
  },
  {
    field: 'fieldType',
    label: '타입',
  },
  {
    field: 'length',
    label: '길이',
  },
];

export enum ETabName {
  request = 0,
  response = 1,
}

export const mappingTabProps = (index: number) => {
  return {
    id: `mapping-message-tab-${index}`,
    'aria-controls': `mapping-message-tab-${index}`,
    disableRipple: true,
  };
};

export const uiData: MessageFieldDto[] = [
  {
    sequence: 1,
    resourceId: 16,
    level: 1,
    physicalName: '',
    logicalName: 'Example Logical',
    fieldType: MessageFieldFieldTypeEnum.BYTE,
    length: '256',
  },
  {
    sequence: 2,
    resourceId: 17,
    level: 2,
    physicalName: 'example_physical_2',
    logicalName: 'Example Logical 2',
    fieldType: MessageFieldFieldTypeEnum.BYTE,
    length: '256',
  },
  {
    sequence: 3,
    resourceId: 18,
    level: 2,
    physicalName: 'example_physical_30',
    logicalName: 'Example Logical 2',
    fieldType: MessageFieldFieldTypeEnum.BYTE,
    length: '256',
  },
  {
    sequence: 4,
    resourceId: 19,
    level: 3,
    physicalName: 'example_physical_20',
    logicalName: 'Example Logical 2',
    fieldType: MessageFieldFieldTypeEnum.BYTE,
    length: '256',
  },
  {
    sequence: 5,
    resourceId: 20,
    level: 3,
    physicalName: 'example_physical_3',
    logicalName: 'Example Logical 2',
    fieldType: MessageFieldFieldTypeEnum.BYTE,
    length: '256',
  },
  {
    sequence: 6,
    resourceId: 21,
    level: 3,
    physicalName: 'example_physical_4',
    logicalName: 'Example Logical 2',
    fieldType: MessageFieldFieldTypeEnum.BYTE,
    length: '256',
  },
  {
    sequence: 7,
    resourceId: 22,
    level: 4,
    physicalName: 'example_physical_5',
    logicalName: 'Example Logical 2',
    fieldType: MessageFieldFieldTypeEnum.BYTE,
    length: '256',
  },
  {
    sequence: 8,
    resourceId: 23,
    level: 2,
    physicalName: 'example_physical_6',
    logicalName: 'Example Logical 2',
    fieldType: MessageFieldFieldTypeEnum.BYTE,
    length: '256',
  },
  {
    sequence: 9,
    resourceId: 24,
    level: 2,
    physicalName: 'example_physical_7',
    logicalName: 'Example Logical 2',
    fieldType: MessageFieldFieldTypeEnum.BYTE,
    length: '256',
  },
  {
    sequence: 10,
    resourceId: 25,
    level: 1,
    physicalName: 'example_physical_8',
    logicalName: 'Example Logical 2',
    fieldType: MessageFieldFieldTypeEnum.BYTE,
    length: '256',
  },
  {
    sequence: 11,
    resourceId: 26,
    level: 1,
    physicalName: 'example_physical_9',
    logicalName: 'Example Logical 2',
    fieldType: MessageFieldFieldTypeEnum.BYTE,
    length: '256',
  },
  {
    sequence: 12,
    resourceId: 27,
    level: 1,
    physicalName: 'example_physical_10',
    logicalName: 'Example Logical 2',
    fieldType: MessageFieldFieldTypeEnum.BYTE,
    length: '256',
  },
  {
    sequence: 13,
    resourceId: 28,
    level: 1,
    physicalName: 'example_physical_11',
    logicalName: 'Example Logical 2',
    fieldType: MessageFieldFieldTypeEnum.BYTE,
    length: '256',
  },
  {
    sequence: 14,
    resourceId: 29,
    level: 1,
    physicalName: 'example_physical_12',
    logicalName: 'Example Logical 2',
    fieldType: MessageFieldFieldTypeEnum.BYTE,
    length: '256',
  },
  {
    sequence: 15,
    resourceId: 30,
    level: 1,
    physicalName: 'example_physical_13',
    logicalName: 'Example Logical 2',
    fieldType: MessageFieldFieldTypeEnum.BYTE,
    length: '256',
  },
];
