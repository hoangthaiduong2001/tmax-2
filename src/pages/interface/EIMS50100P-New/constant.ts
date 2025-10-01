import { maskingOptions, repetitionTypeOptions, typeOptions } from '@/components/organisms/modals/const';

import { PropertyTypeEnum } from '@/apis/generated/data-contracts';
import {
  ExtendedPropertiesTableModel,
  InterfaceModel,
  MessageFieldModel,
} from '@/pages/interface/EIMS50100P-New//type';

import { messageTypeOptions } from '@/constants/common';
import { IOption, IPlainObject } from '@/types/common';
import { TTableFormColumn } from '@/types/tableForm';

export enum EParentTabType {
  RESOURCE = 'RESOURCE',
  TARGET = 'TARGET',
}

export const transmissionTypeSampleData: IOption<string>[] = [
  ...messageTypeOptions,
  { value: 'A', label: '전체' },
  { value: 'AD', label: '단말(AD)' },
  { value: 'C', label: '온라인' },
  { value: 'D', label: '동기' },
  { value: 'E', label: '양방향' },
  { value: 'F', label: '실시간' },
  { value: 'MCI', label: 'MCI' },
];

export const cycleSampleData: IOption<string>[] = [
  ...messageTypeOptions,
  { value: 'A', label: '전체' },
  { value: 'AD', label: '단말(AD)' },
  { value: 'C', label: '온라인' },
  { value: 'D', label: '동기' },
  { value: 'E', label: '양방향' },
  { value: 'F', label: '실시간' },
  { value: 'MCI', label: 'MCI' },
];

export const initExtendedPropertiesData: ExtendedPropertiesTableModel = {
  key: '',
  value: '',
};

export const initMessageFieldValue: MessageFieldModel = {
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

export const initialInterfaceValue: InterfaceModel = {
  basicInformation: {
    interfaceId: '',
    channelCode: '',
    serialNumber: '',
    cycle: '',
    transmissionType: '',
    comments: '',
    version: 1,
    category: '',
    processingClassification: '',
    processingMethod: '',
  },
  extendsBasicInformation: {},
  sourceSystem: {
    systemCode: '',
    propertyList: [
      { label: '확장정보1', value: '', key: '0', type: PropertyTypeEnum.INTERFACE },
      { label: '확장정보2', value: '서버정보내용', key: '1', type: PropertyTypeEnum.SYSTEM },
    ],
    requestMessage: {
      resourceId: undefined,
      messageId: '',
      name: '',
      comments: '',
      type: '', //SaveMessageRequestTypeEnum.BODY,

      businessSystemCode: '',
      messageType: '',
      useCommonMessage: 'true',
      useTopMessage: 'true',
      // commonMessages: [],
      // parentMessages: [],
    },
    responseMessage: {
      // resourceId: undefined,
      messageId: '',
      name: '',
      comments: '',
      type: '', //SaveMessageRequestTypeEnum.BODY,
      businessSystemCode: '',
      messageType: '',
      useCommonMessage: 'true',
      useTopMessage: 'true',
    },
  },
  targetSystem: {
    systemCode: '',
    requestMessage: {
      resourceId: undefined,
      messageId: '',
      name: '',
      comments: '',
      type: '', //SaveMessageRequestTypeEnum.BODY,

      businessSystemCode: '',
      messageType: '',
      useCommonMessage: 'true',
      useTopMessage: 'true',
      // commonMessages: [],
      // parentMessages: [],
    },
    responseMessage: {
      // resourceId: undefined,
      messageId: '',
      name: '',
      comments: '',
      type: '', //SaveMessageRequestTypeEnum.BODY,
      businessSystemCode: '',
      messageType: '',
      useCommonMessage: 'true',
      useTopMessage: 'true',
    },
  },

  requestMapping: {},
  responseMapping: {},
  extendedPropertiesTable: [],

  CommonHeaderMessage: [],
  HeaderHeaderMessage: [],
};

export const formatOption: IOption<string>[] = [
  {
    label: 'JSON',
    value: 'JSON',
  },
  {
    label: 'STRING',
    value: 'STRING',
  },
];

export const columnFormOptions: TTableFormColumn<IPlainObject>[] = [
  {
    field: 'level',
    label: 'Lv',
    type: 'text',
    isSticky: true,
  },
  {
    field: 'physicalName',
    label: '물리명',
    type: 'input',
    isSticky: true,
    headerHelperMessage: '물리명 에러',
  },
  {
    field: 'logicalName',
    label: '논리명',
    type: 'input',
    isSticky: true,
  },
  {
    field: 'type',
    label: '타입',
    type: 'dropdown',
    optionData: typeOptions,
    isSticky: true,
    defaultValue: 'include',
  },
  {
    field: 'length',
    label: '길이',
    type: 'input',
    isSticky: true,
  },
  {
    field: 'decimal',
    label: '소수',
    type: 'input',
    isSticky: true,
  },
  {
    field: 'default',
    label: '기본값',
    type: 'input',
    isSticky: true,
  },
  {
    field: 'repetitionType',
    label: '반복타입',
    type: 'dropdown',
    optionData: repetitionTypeOptions,
    defaultValue: 'variable',
  },
  {
    field: 'numberOfIterations',
    label: '반복횟수',
    type: 'input',
  },
  {
    field: 'masking',
    label: '마스킹',
    type: 'dropdown',
    optionData: maskingOptions,
    defaultValue: 'y',
  },
  {
    field: 'fieldEncryption',
    label: '필드암호화',
    type: 'dropdown',
    optionData: maskingOptions,
    defaultValue: 'y',
  },
  {
    field: 'metaCheck',
    label: '메타체크',
    type: 'text',
  },
  {
    field: 'encode',
    label: 'Encode(JSO Data)',
    type: 'text',
  },
];
