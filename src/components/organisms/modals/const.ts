import { IsNumber } from 'class-validator';

import {
  InterfaceModel,
  MessageBasicInformationProps,
  SystemProps,
  triggerModel,
} from '@/pages/interface/EIMS50100P/type';

import { messageTypeOptions } from '@/constants/common';
import { BooleanString } from '@/constants/enum';
import { IPlainObject } from '@/types/common';
import { ITableViewColumnOption } from '@/types/tableView';

export const channelCodeSampleData = [
  { value: 'A', label: '전체' },
  { value: 'AD', label: '단말(AD)' },
  { value: 'C', label: '온라인' },
  { value: 'D', label: '동기' },
  { value: 'E', label: '양방향' },
  { value: 'F', label: '실시간' },
  { value: 'MCI', label: 'MCI' },
];

export class TableModel {}

export const extendedPropertiesDataList = [
  {
    no: '1',
    key: '',
    value: '',
  },
  {
    no: '2',
    key: '',
    value: '',
  },
];

export const commonHeaderMessageDataList = [
  {
    no: '10',
    lv: '1',
    물리명: 'FEDU_ENP_NO',
    논리명: '교육임직원번호',
    타입: 'COMMON',
    길이: '2',
    소수: '0',
    기본값: '0',
    반복타입: 'NOT',
    반복횟수: 'N',
    마스킹: 'N',
    필드암호화: 'N',
    확장정보1: '-',
    확장정보2: '-',
  },
  {
    no: '9',
    lv: '1',
    물리명: 'FEDU_ENP_NO',
    논리명: '교육임직원번호',
    타입: 'COMMON',
    길이: '2',
    소수: '0',
    기본값: '0',
    반복타입: 'NOT',
    반복횟수: 'N',
    마스킹: 'N',
    필드암호화: 'N',
    확장정보1: '-',
    확장정보2: '-',
  },
  {
    no: '8',
    lv: '1',
    물리명: 'FEDU_ENP_NO',
    논리명: '교육임직원번호',
    타입: 'COMMON',
    길이: '2',
    소수: '0',
    기본값: '0',
    반복타입: 'NOT',
    반복횟수: 'N',
    마스킹: 'N',
    필드암호화: 'N',
    확장정보1: '-',
    확장정보2: '-',
  },
  {
    no: '7',
    lv: '1',
    물리명: 'FEDU_ENP_NO',
    논리명: '교육임직원번호',
    타입: 'COMMON',
    길이: '2',
    소수: '0',
    기본값: '0',
    반복타입: 'NOT',
    반복횟수: 'N',
    마스킹: 'N',
    필드암호화: 'N',
    확장정보1: '-',
    확장정보2: '-',
  },
  {
    no: '6',
    lv: '1',
    물리명: 'FEDU_ENP_NO',
    논리명: '교육임직원번호',
    타입: 'COMMON',
    길이: '2',
    소수: '0',
    기본값: '0',
    반복타입: 'NOT',
    반복횟수: 'N',
    마스킹: 'N',
    필드암호화: 'N',
    확장정보1: '-',
    확장정보2: '-',
  },
];

export const columnViewOptions: ITableViewColumnOption<IPlainObject>[] = [
  {
    field: 'no',
    label: 'No',
    isSticky: true,
    type: 'text',
  },
  {
    field: 'lv',
    label: 'Lv',
    isSticky: true,
    type: 'text',
  },
  {
    field: '물리명',
    label: '물리명',
    isSticky: true,
    type: 'text',
  },
  {
    field: '논리명',
    label: '논리명',
    isSticky: true,
    type: 'text',
  },
  {
    field: '타입',
    label: '타입',
    isSticky: true,
    type: 'text',
  },
  {
    field: '길이',
    label: '길이',
    isSticky: true,
    type: 'text',
  },
  {
    field: '소수',
    label: '소수',
    isSticky: true,
    type: 'text',
  },
  {
    field: '기본값',
    isSticky: true,
    label: '기본값',
    type: 'text',
  },
  {
    field: '반복타입',
    label: '반복타입',
    type: 'text',
  },
  {
    field: '반복횟수',
    label: '반복횟수',
    type: 'text',
  },
  {
    field: '마스킹',
    label: '마스킹',
    type: 'text',
  },
  {
    field: '필드암호화',
    label: '필드암호화',
    type: 'text',
  },
  {
    field: '확장정보1',
    label: '확장정보1',
    type: 'text',
  },
  {
    field: '확장정보2',
    label: '확장정보2',
    type: 'text',
  },
];

export const MessageDetailDataList = [
  {
    no: '1',
    lv: '1',
    physicalName: 'TCH Header',
    logicalName: '계리일자',
    type: 'include',
    length: '8',
    decimal: '0',
    default: '0',
    repetitionType: 'variable',
    numberOfIterations: 'GRID01_CNT',
    masking: 'y',
    fieldEncryption: 'y',
    metaCheck: '',
    encode: '',
  },
  {
    no: '2',
    lv: '1',
    physicalName: 'acmt dt',
    logicalName: '계리일자',
    type: 'string',
    length: '8',
    decimal: '0',
    default: '0',
    repetitionType: 'not',
    numberOfIterations: '0',
    masking: 'y',
    fieldEncryption: 'y',
    metaCheck: '',
    encode: '',
  },
];

export const typeOptions = [
  {
    value: 'include',
    label: 'Include',
  },
  {
    value: 'string',
    label: 'String',
  },
];

export const repetitionTypeOptions = [
  {
    value: 'variable',
    label: 'Variable',
  },
  {
    value: 'not',
    label: 'Not',
  },
];

export const maskingOptions = [
  {
    value: 'y',
    label: 'Y',
  },
  {
    value: 'n',
    label: 'N',
  },
];

export class MessageDetailModel {
  @IsNumber({}, { message: '물리명 에러' })
  physicalName: string;
}

export type SourceMessageDto = {
  messageID?: string;
  messageName?: string;
  totalLength?: string | number;
  explanation?: string;
  versionInformation?: string;
  businessSystemCode?: string;
  businessSystemCodeDescribe?: string;
  use?: boolean;
  useCmMessage?: boolean;
  useUpperMessage?: boolean;
};

export const initialMessageBasicInfoValue: MessageBasicInformationProps = {
  messageId: '',
  name: '',
  totalLength: 0,
  messageType: messageTypeOptions[0].value,
  properties: [],
  comments: '',
  version: 0,
  useCommonMessage: BooleanString.FALSE,
  useTopMessage: BooleanString.FALSE,
};

export const initialSystemValue: SystemProps = {
  code: '',
  properties: [],
  requestMessage: initialMessageBasicInfoValue,
  responseMessage: initialMessageBasicInfoValue,
};

export const initialInterfaceValue: InterfaceModel = {
  interfaceId: '',
  channelCode: messageTypeOptions[0].value,
  serialNumber: '',
  targetSystem: initialSystemValue,
  sourceSystem: initialSystemValue,
  version: 1,
  comments: '',
  basicInformation: {
    category: '',
    processingClassification: '',
    processingMethod: '',
  },
  ExtendedProperties: [],
  CommonHeaderMessage: {},
};

export const triggerDefaultValue: triggerModel = {
  sourceSystem: {
    requestMessage: '',
    responseMessage: '',
  },
  targetSystem: {
    requestMessage: '',
    responseMessage: '',
  },
};

export type MetaSearchDto = {
  column1: string;
  column2: string;
  column3: string;
  column4: string;
  column5: string;
  column6: string;
  column7: string;
};

export const messageModalLeftDataList = [
  {
    column1: '1',
    column2: 'MSG00000',
    column3: 'axm_dt',
    column4: '임직원',
    column5: '김신한',
    column6: '2023.01.01',
  },
  {
    column1: '2',
    column2: 'MSG00000',
    column3: 'axm_dt',
    column4: '임직원',
    column5: '김신한',
    column6: '2023.01.01',
  },
  {
    column1: '3',
    column2: 'MSG00000',
    column3: 'axm_dt',
    column4: '임직원',
    column5: '김신한',
    column6: '2023.01.01',
  },
  {
    column1: '1',
    column2: 'MSG00000',
    column3: 'axm_dt',
    column4: '임직원',
    column5: '김신한',
    column6: '2023.01.01',
  },
  {
    column1: '2',
    column2: 'MSG00000',
    column3: 'axm_dt',
    column4: '임직원',
    column5: '김신한',
    column6: '2023.01.01',
  },
  {
    column1: '3',
    column2: 'MSG00000',
    column3: 'axm_dt',
    column4: '임직원',
    column5: '김신한',
    column6: '2023.01.01',
  },
  {
    column1: '1',
    column2: 'MSG00000',
    column3: 'axm_dt',
    column4: '임직원',
    column5: '김신한',
    column6: '2023.01.01',
  },
  {
    column1: '2',
    column2: 'MSG00000',
    column3: 'axm_dt',
    column4: '임직원',
    column5: '김신한',
    column6: '2023.01.01',
  },
  {
    column1: '3',
    column2: 'MSG00000',
    column3: 'axm_dt',
    column4: '임직원',
    column5: '김신한',
    column6: '2023.01.01',
  },
  {
    column1: '1',
    column2: 'MSG00000',
    column3: 'axm_dt',
    column4: '임직원',
    column5: '김신한',
    column6: '2023.01.01',
  },
  {
    column1: '2',
    column2: 'MSG00000',
    column3: 'axm_dt',
    column4: '임직원',
    column5: '김신한',
    column6: '2023.01.01',
  },
  {
    column1: '3',
    column2: 'MSG00000',
    column3: 'axm_dt',
    column4: '임직원',
    column5: '김신한',
    column6: '2023.01.01',
  },
  {
    column1: '1',
    column2: 'MSG00000',
    column3: 'axm_dt',
    column4: '임직원',
    column5: '김신한',
    column6: '2023.01.01',
  },
  {
    column1: '2',
    column2: 'MSG00000',
    column3: 'axm_dt',
    column4: '임직원',
    column5: '김신한',
    column6: '2023.01.01',
  },
  {
    column1: '3',
    column2: 'MSG00000',
    column3: 'axm_dt',
    column4: '임직원',
    column5: '김신한',
    column6: '2023.01.01',
  },
  {
    column1: '1',
    column2: 'MSG00000',
    column3: 'axm_dt',
    column4: '임직원',
    column5: '김신한',
    column6: '2023.01.01',
  },
  {
    column1: '2',
    column2: 'MSG00000',
    column3: 'axm_dt',
    column4: '임직원',
    column5: '김신한',
    column6: '2023.01.01',
  },
  {
    column1: '3',
    column2: 'MSG00000',
    column3: 'axm_dt',
    column4: '임직원',
    column5: '김신한',
    column6: '2023.01.01',
  },
  {
    column1: '1',
    column2: 'MSG00000',
    column3: 'axm_dt',
    column4: '임직원',
    column5: '김신한',
    column6: '2023.01.01',
  },
  {
    column1: '2',
    column2: 'MSG00000',
    column3: 'axm_dt',
    column4: '임직원',
    column5: '김신한',
    column6: '2023.01.01',
  },
  {
    column1: '3',
    column2: 'MSG00000',
    column3: 'axm_dt',
    column4: '임직원',
    column5: '김신한',
    column6: '2023.01.01',
  },
  {
    column1: '1',
    column2: 'MSG00000',
    column3: 'axm_dt',
    column4: '임직원',
    column5: '김신한',
    column6: '2023.01.01',
  },
  {
    column1: '2',
    column2: 'MSG00000',
    column3: 'axm_dt',
    column4: '임직원',
    column5: '김신한',
    column6: '2023.01.01',
  },
  {
    column1: '3',
    column2: 'MSG00000',
    column3: 'axm_dt',
    column4: '임직원',
    column5: '김신한',
    column6: '2023.01.01',
  },
  {
    column1: '1',
    column2: 'MSG00000',
    column3: 'axm_dt',
    column4: '임직원',
    column5: '김신한',
    column6: '2023.01.01',
  },
  {
    column1: '2',
    column2: 'MSG00000',
    column3: 'axm_dt',
    column4: '임직원',
    column5: '김신한',
    column6: '2023.01.01',
  },
  {
    column1: '3',
    column2: 'MSG00000',
    column3: 'axm_dt',
    column4: '임직원',
    column5: '김신한',
    column6: '2023.01.01',
  },
  {
    column1: '1',
    column2: 'MSG00000',
    column3: 'axm_dt',
    column4: '임직원',
    column5: '김신한',
    column6: '2023.01.01',
  },
  {
    column1: '2',
    column2: 'MSG00000',
    column3: 'axm_dt',
    column4: '임직원',
    column5: '김신한',
    column6: '2023.01.01',
  },
  {
    column1: '3',
    column2: 'MSG00000',
    column3: 'axm_dt',
    column4: '임직원',
    column5: '김신한',
    column6: '2023.01.01',
  },
  {
    column1: '1',
    column2: 'MSG00000',
    column3: 'axm_dt',
    column4: '임직원',
    column5: '김신한',
    column6: '2023.01.01',
  },
  {
    column1: '2',
    column2: 'MSG00000',
    column3: 'axm_dt',
    column4: '임직원',
    column5: '김신한',
    column6: '2023.01.01',
  },
  {
    column1: '3',
    column2: 'MSG00000',
    column3: 'axm_dt',
    column4: '임직원',
    column5: '김신한',
    column6: '2023.01.01',
  },
  {
    column1: '1',
    column2: 'MSG00000',
    column3: 'axm_dt',
    column4: '임직원',
    column5: '김신한',
    column6: '2023.01.01',
  },
  {
    column1: '2',
    column2: 'MSG00000',
    column3: 'axm_dt',
    column4: '임직원',
    column5: '김신한',
    column6: '2023.01.01',
  },
  {
    column1: '3',
    column2: 'MSG00000',
    column3: 'axm_dt',
    column4: '임직원',
    column5: '김신한',
    column6: '2023.01.01',
  },
  {
    column1: '1',
    column2: 'MSG00000',
    column3: 'axm_dt',
    column4: '임직원',
    column5: '김신한',
    column6: '2023.01.01',
  },
  {
    column1: '2',
    column2: 'MSG00000',
    column3: 'axm_dt',
    column4: '임직원',
    column5: '김신한',
    column6: '2023.01.01',
  },
  {
    column1: '3',
    column2: 'MSG00000',
    column3: 'axm_dt',
    column4: '임직원',
    column5: '김신한',
    column6: '2023.01.01',
  },
  {
    column1: '1',
    column2: 'MSG00000',
    column3: 'axm_dt',
    column4: '임직원',
    column5: '김신한',
    column6: '2023.01.01',
  },
  {
    column1: '2',
    column2: 'MSG00000',
    column3: 'axm_dt',
    column4: '임직원',
    column5: '김신한',
    column6: '2023.01.01',
  },
  {
    column1: '3',
    column2: 'MSG00000',
    column3: 'axm_dt',
    column4: '임직원',
    column5: '김신한',
    column6: '2023.01.01',
  },
];

export const columnViewModalOptions: ITableViewColumnOption<IPlainObject>[] = [
  {
    field: 'column1',
    label: 'No',
    type: 'text',
  },
  {
    field: 'column2',
    label: '메시지ID',
    type: 'text',
  },
  {
    field: 'column3',
    label: '메시지명',
    type: 'text',
  },
  {
    field: 'column4',
    label: '설명',
    type: 'text',
  },
  {
    field: 'column5',
    label: '작성자',
    type: 'text',
  },
  {
    field: 'column6',
    label: '작성일',
    type: 'text',
  },
];

export const messageModalRightDataList1 = [
  {
    column1: '1',
    column2: '1',
    column3: 'FEDU_EMP_NOV',
    column4: '교육임직원교육임직',
    column5: 'GROUP',
    column6: '3',
    column7: '0',
    column8: '-',
  },
  {
    column1: '2',
    column2: '2',
    column3: 'FEDU_EMP_NOV',
    column4: '교육임직원교육임직',
    column5: 'STRING',
    column6: '4',
    column7: '0',
    column8: '-',
  },
];

export const rightColumnsConfig1: ITableViewColumnOption<IPlainObject>[] = [
  {
    field: 'column1',
    label: 'No',
    type: 'text',
  },
  {
    field: 'column2',
    label: '레벨',
    type: 'text',
  },
  {
    field: 'column3',
    label: '물리명',
    type: 'text',
  },
  {
    field: 'column4',
    label: '논리명',
    type: 'text',
  },
  {
    field: 'column5',
    label: '타입',
    type: 'text',
  },
  {
    field: 'column6',
    label: '길이',
    type: 'text',
  },
  {
    field: 'column7',
    label: '소수',
    type: 'text',
  },
  {
    field: 'column8',
    label: '기본값',
    type: 'text',
  },
];

export const messageModalRightDataList2 = [
  {
    column1: '1',
    column2: '1',
    column3: 'FEDU_EMP_NOV',
    column4: '교육임직원교육임직',
    column5: 'GROUP',
    column6: '3',
    column7: '0',
    column8: '-',
  },
  {
    column1: '2',
    column2: '2',
    column3: 'FEDU_EMP_NOV',
    column4: '교육임직원교육임직',
    column5: 'STRING',
    column6: '4',
    column7: '0',
    column8: '-',
  },
  {
    column1: '3',
    column2: '2',
    column3: 'FEDU_EMP_NOV',
    column4: '교육임직원교육임직',
    column5: 'STRING',
    column6: '7',
    column7: '0',
    column8: '-',
  },
  {
    column1: '4',
    column2: '2',
    column3: 'FEDU_EMP_NOV',
    column4: '교육임직원교육임직',
    column5: 'STRING',
    column6: '1',
    column7: '0',
    column8: '-',
  },
];

export const rightColumnsConfig2: ITableViewColumnOption<IPlainObject>[] = [
  {
    field: 'column1',
    label: 'No',
    type: 'text',
  },
  {
    field: 'column2',
    label: '레벨',
    type: 'text',
  },
  {
    field: 'column3',
    label: '물리명',
    type: 'text',
  },
  {
    field: 'column4',
    label: '논리명',
    type: 'text',
  },
  {
    field: 'column5',
    label: '타입',
    type: 'text',
  },
  {
    field: 'column6',
    label: '길이',
    type: 'text',
  },
  {
    field: 'column7',
    label: '소수',
    type: 'text',
  },
  {
    field: 'column8',
    label: '기본값',
    type: 'text',
  },
];

export const messageModalRightDataList3 = [
  {
    column1: '1',
    column2: '1',
    column3: 'FEDU_EMP_NOV',
    column4: '교육임직원교육임직',
    column5: 'GROUP',
    column6: '3',
    column7: '0',
    column8: '-',
  },
  {
    column1: '2',
    column2: '2',
    column3: 'FEDU_EMP_NOV',
    column4: '교육임직원교육임직',
    column5: 'STRING',
    column6: '4',
    column7: '0',
    column8: '-',
  },
  {
    column1: '3',
    column2: '2',
    column3: 'FEDU_EMP_NOV',
    column4: '교육임직원교육임직',
    column5: 'STRING',
    column6: '7',
    column7: '0',
    column8: '-',
  },
  {
    column1: '4',
    column2: '2',
    column3: 'FEDU_EMP_NOV',
    column4: '교육임직원교육임직',
    column5: 'STRING',
    column6: '1',
    column7: '0',
    column8: '-',
  },
  {
    column1: '4',
    column2: '2',
    column3: 'FEDU_EMP_NOV',
    column4: '교육임직원교육임직',
    column5: 'STRING',
    column6: '9',
    column7: '0',
    column8: '-',
  },
  {
    column1: '4',
    column2: '2',
    column3: 'FEDU_EMP_NOV',
    column4: '교육임직원교육임직',
    column5: 'STRING',
    column6: '6',
    column7: '0',
    column8: '-',
  },
];

export const rightColumnsConfig3: ITableViewColumnOption<IPlainObject>[] = [
  {
    field: 'column1',
    label: 'No',
    type: 'text',
  },
  {
    field: 'column2',
    label: '레벨',
    type: 'text',
  },
  {
    field: 'column3',
    label: '물리명',
    type: 'text',
  },
  {
    field: 'column4',
    label: '논리명',
    type: 'text',
  },
  {
    field: 'column5',
    label: '타입',
    type: 'text',
  },
  {
    field: 'column6',
    label: '길이',
    type: 'text',
  },
  {
    field: 'column7',
    label: '소수',
    type: 'text',
  },
  {
    field: 'column8',
    label: '기본값',
    type: 'text',
  },
];

export const previousMessageLeftDataList = [
  {
    column1: '1',
    column2: 'MSG00000',
    column3: 'axm_dt',
    column4: '임직원',
    column5: '김신한',
    column6: '2023.01.01',
  },
  {
    column1: '2',
    column2: 'MSG00000',
    column3: 'axm_dt',
    column4: '임직원',
    column5: '김신한',
    column6: '2023.01.01',
  },
  {
    column1: '3',
    column2: 'MSG00000',
    column3: 'axm_dt',
    column4: '임직원',
    column5: '김신한',
    column6: '2023.01.01',
  },
];

export const previousMessageLeftColumnsConfig: ITableViewColumnOption<IPlainObject>[] = [
  {
    field: 'column1',
    label: 'No',
    type: 'text',
  },
  {
    field: 'column2',
    label: '메시지ID	',
    type: 'text',
  },
  {
    field: 'column3',
    label: '메시지명',
    type: 'text',
  },
  {
    field: 'column4',
    label: '설명',
    type: 'text',
  },
  {
    field: 'column5',
    label: '작성자',
    type: 'text',
  },
  {
    field: 'column6',
    label: '작성일',
    type: 'text',
  },
];

export const previousMessageRightDataList = [
  {
    column1: '1',
    column2: '1',
    column3: 'FEDU_EMP_NOV',
    column4: '교육임직원교육임직',
    column5: 'GROUP',
    column6: '3',
    column7: '0',
    column8: '-',
  },
  {
    column1: '2',
    column2: '2',
    column3: 'FEDU_EMP_NOV',
    column4: '교육임직원교육임직',
    column5: 'STRING',
    column6: '4',
    column7: '0',
    column8: '-',
  },
];

export const previousMessageRightColumnsConfig: ITableViewColumnOption<IPlainObject>[] = [
  {
    field: 'column1',
    label: 'No',
    type: 'text',
  },
  {
    field: 'column2',
    label: '레벨',
    type: 'text',
  },
  {
    field: 'column3',
    label: '물리명',
    type: 'text',
  },
  {
    field: 'column4',
    label: '논리명',
    type: 'text',
  },
  {
    field: 'column5',
    label: '타입',
    type: 'text',
  },
  {
    field: 'column6',
    label: '길이',
    type: 'text',
  },
  {
    field: 'column7',
    label: '소수',
    type: 'text',
  },
  {
    field: 'column8',
    label: '기본값',
    type: 'text',
  },
];

export const metaSearchDataList: MetaSearchDto[] = [
  {
    column1: '1',
    column2: 'TCH Header',
    column3: 'TCH 헤더',
    column4: 'Include',
    column5: '10',
    column6: '0',
    column7: '0',
  },
  {
    column1: '2',
    column2: 'acmt dt',
    column3: '계리일자',
    column4: 'String',
    column5: '8',
    column6: '8',
    column7: '0',
  },
  {
    column1: '3',
    column2: 'acmt dt',
    column3: '계리일자',
    column4: 'String',
    column5: '8',
    column6: '8',
    column7: '0',
  },
  {
    column1: '4',
    column2: 'acmt dt',
    column3: '계리일자4',
    column4: 'String',
    column5: '8',
    column6: '8',
    column7: '0',
  },
  {
    column1: '5',
    column2: 'acmt dt',
    column3: '계리일자5',
    column4: 'String',
    column5: '8',
    column6: '8',
    column7: '0',
  },
  {
    column1: '6',
    column2: 'acmt dt',
    column3: '계리일자',
    column4: 'String6',
    column5: '8',
    column6: '8',
    column7: '0',
  },
  {
    column1: '7',
    column2: 'acmt dt',
    column3: '계리일자7',
    column4: 'String7',
    column5: '8',
    column6: '8',
    column7: '0',
  },
  {
    column1: '8',
    column2: 'acmt dt',
    column3: '계리일자',
    column4: 'String8',
    column5: '8',
    column6: '8',
    column7: '0',
  },
  {
    column1: '9',
    column2: 'acmt d9t',
    column3: '계리일자',
    column4: 'String',
    column5: '8',
    column6: '8',
    column7: '0',
  },
  {
    column1: '10',
    column2: 'acmt dt',
    column3: '계리일자',
    column4: 'String10',
    column5: '8',
    column6: '8',
    column7: '0',
  },
  {
    column1: '11',
    column2: 'acmt dt',
    column3: '계리일자',
    column4: 'String10',
    column5: '8',
    column6: '8',
    column7: '0',
  },
  {
    column1: '12',
    column2: 'acmt dt',
    column3: '계리일자',
    column4: 'String10',
    column5: '8',
    column6: '8',
    column7: '0',
  },
  {
    column1: '13',
    column2: 'acmt dt',
    column3: '계리일자',
    column4: 'String10',
    column5: '8',
    column6: '8',
    column7: '0',
  },
  {
    column1: '14',
    column2: 'acmt dt',
    column3: '계리일자',
    column4: 'String10',
    column5: '8',
    column6: '8',
    column7: '0',
  },
  {
    column1: '15',
    column2: 'acmt dt',
    column3: '계리일자',
    column4: 'String10',
    column5: '8',
    column6: '8',
    column7: '0',
  },
  {
    column1: '16',
    column2: 'acmt dt',
    column3: '계리일자',
    column4: 'String10',
    column5: '8',
    column6: '8',
    column7: '0',
  },
  {
    column1: '17',
    column2: 'acmt dt',
    column3: '계리일자',
    column4: 'String10',
    column5: '8',
    column6: '8',
    column7: '0',
  },
  {
    column1: '18',
    column2: 'acmt dt',
    column3: '계리일자',
    column4: 'String10',
    column5: '8',
    column6: '8',
    column7: '0',
  },
  {
    column1: '19',
    column2: 'acmt dt',
    column3: '계리일자',
    column4: 'String10',
    column5: '8',
    column6: '8',
    column7: '0',
  },
  {
    column1: '20',
    column2: 'acmt dt',
    column3: '계리일자',
    column4: 'String10',
    column5: '8',
    column6: '8',
    column7: '0',
  },
];
