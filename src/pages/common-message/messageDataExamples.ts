import { TCommonMessage } from '@/pages/common-message/types';

export const dataList: TCommonMessage[] = [
  {
    sequence: 0,
    level: 2,
    physicalName: '',
    logicalName: 'Example Logical',
    fieldType: 'text',
    length: '10',
    decimalSize: '2',
    defaultValue: 'default',
    comments: 'none',
    arraySize: '0',
    mask: 'false',
    encryption: 'false',
    properties: [],
  },
  {
    sequence: 2,
    level: 1,
    physicalName: 'example_physical_2',
    logicalName: 'Example Logical 2',
    fieldType: '',
    length: '5',
    decimalSize: '2',
    defaultValue: 'default 2',
    comments: 'none',
    arraySize: '0',
    mask: 'false',
    encryption: 'false',
    properties: [],
  },
];
