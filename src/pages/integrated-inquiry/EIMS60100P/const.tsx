import dayjs from 'dayjs';

import {
  InterfaceDefinitionInfoDto,
  InterfaceDefinitionInfoStateEnum,
  MessageInfoDto,
  StateListEnum,
} from '@/apis/generated/data-contracts';
import { SearchParamsType } from '@/pages/integrated-inquiry/EIMS60100P/types';
import { paths } from '@/routes/paths';
import { convertDateWithFormat, convertToFullDate } from '@/utils/helpers/date';
import { getLabel } from '@/utils/helpers/format';

import { allDropdownOptions } from '@/constants/common';
import { TBreadcrumb } from '@/types/breadcrumb';
import { IOption } from '@/types/common';
import { ITableViewColumnOption } from '@/types/tableView';

export const integratedBreadcrumb: TBreadcrumb[] = [
  {
    title: '통합조회',
    path: paths.integratedInquiry.index,
  },
];

export enum EDivisionTypes {
  INTERFACE = 'interface',
  MESSAGE = 'message',
}

export const divisionTypeOptions: IOption[] = [
  {
    label: '인터페이스',
    value: EDivisionTypes.INTERFACE,
  },
  {
    label: '메시지',
    value: EDivisionTypes.MESSAGE,
  },
];

export const interfaceConditionOptions: IOption<string>[] = [
  { value: 'interfaceId', label: '인터페이스 ID' },
  { value: 'comments', label: '설명' },
  { value: 'creator', label: '작성자' },
];

export const messageConditionOptions: IOption<string>[] = [
  { value: 'messageId', label: '메시지 ID' },
  { value: 'comments', label: '설명' },
  { value: 'creator', label: '작성자' },
];

export const stateInterfaceOptions: IOption<string>[] = [
  { ...allDropdownOptions },
  {
    label: '저장완료',
    value: InterfaceDefinitionInfoStateEnum.SAVED,
    description: '필수값 입력 후 저장',
  },
  {
    label: '등록완료',
    value: InterfaceDefinitionInfoStateEnum.REGISTERED,
    description: '소스/타겟 메시지까지 작성 후 등록',
  },
  {
    label: '결재진행중',
    value: InterfaceDefinitionInfoStateEnum.APPROVAL_IN_PROGRESS,
    description: '배포 결재 진행중',
  },
  {
    label: '반려',
    value: InterfaceDefinitionInfoStateEnum.APPROVAL_REJECTED,
  },
  {
    label: '배포완료',
    value: InterfaceDefinitionInfoStateEnum.DEPLOYED,
  },
  {
    label: '오류',
    value: InterfaceDefinitionInfoStateEnum.DEPLOY_ERROR,
  },
  {
    label: '삭제',
    value: InterfaceDefinitionInfoStateEnum.DELETED,
  },
];

export const stateMessageOptions: IOption<string>[] = [
  { ...allDropdownOptions },
  {
    label: '저장완료',
    value: InterfaceDefinitionInfoStateEnum.SAVED,
  },
  {
    label: '등록완료',
    value: InterfaceDefinitionInfoStateEnum.REGISTERED,
  },
];

export const interfacePeriodTypeOptions = [
  {
    label: '작성일자',
    value: 'creationDate',
  },
  {
    label: '승인일자',
    value: 'approvalDate',
  },
];

export const messagePeriodTypeOptions = [
  {
    label: '작성일자',
    value: 'creationDate',
  },
];

export const defaultViewingPeriod = {
  periodType: interfacePeriodTypeOptions[0].value,
  from: convertToFullDate(dayjs().subtract(1, 'month')),
  to: convertToFullDate(dayjs()),
};

export const interfaceColumnOptions: ITableViewColumnOption<InterfaceDefinitionInfoDto>[] = [
  {
    field: 'interfaceId',
    label: '인터페이스 ID',
    sortable: true,
  },
  {
    field: 'comments',
    label: '설명',
    sortable: true,
    valueRenderAs: (rowData) => rowData?.comments ?? '',
  },
  {
    field: 'interfaceTypeName',
    label: '유형',
    sortable: true,
    valueRenderAs: (rowData) => rowData?.interfaceTypeName ?? '',
  },
  {
    field: 'sourceSystemName',
    label: '소스시스템코드',
    sortable: true,
    valueRenderAs: (rowData) => rowData?.sourceSystemName ?? '',
  },
  {
    field: 'targetSystemName',
    label: '타겟시스템코드',
    sortable: true,
    valueRenderAs: (rowData) => rowData?.targetSystemName ?? '',
  },
  {
    field: 'handlingTypeName',
    label: '처리구분',
    sortable: true,
    valueRenderAs: (rowData) => rowData?.handlingTypeName ?? '',
  },
  {
    field: 'responseTypeName',
    label: '처리방식',
    sortable: true,
    valueRenderAs: (rowData) => rowData?.responseTypeName ?? '',
  },
  {
    field: 'state',
    label: '진행상태',
    sortable: true,
  },
  {
    field: 'creator',
    label: '작성자',
    valueRenderAs(rowData) {
      return rowData.creator?.name;
    },
    sortable: true,
  },
  {
    field: 'creationDate',
    label: '작성일자',
    valueRenderAs: (rowData) => convertDateWithFormat(rowData.creationDate as string, 'YYYY-MM-DD HH:mm'),
    sortable: true,
  },
  {
    field: 'approvalManager',
    label: '결재승인자',
    sortable: true,
    valueRenderAs: (rowData) => (rowData?.approvalManager as string) ?? '',
  },
  {
    field: 'approvalDate',
    label: '승인일자',
    valueRenderAs: (rowData) => convertDateWithFormat(rowData.approvalDate as string, 'YYYY-MM-DD HH:mm'),
    sortable: true,
  },
];

export const messageColumnOptionsBase: ITableViewColumnOption<MessageInfoDto>[] = [
  {
    field: 'messageId',
    label: '메시지 ID',
    type: 'text',
    sortable: true,
  },
  {
    field: 'name',
    label: '메시지명',
    type: 'text',
    sortable: true,
  },
  {
    field: 'formatNames',
    label: '메시지타입',
    sortable: true,
    valueRenderAs(rowData) {
      return rowData.formatNames?.map((format) => format).join(', ');
    },
  },
  {
    field: 'businessSystemCodeName',
    label: '업무시스템코드',
  },
  {
    field: 'version',
    label: '버전',
    sortable: true,
  },
  {
    field: 'state',
    label: '진행상태',
    sortable: true,
    valueRenderAs(rowData) {
      return getLabel(rowData.state as string, stateMessageOptions);
    },
  },
  {
    field: 'creator',
    label: '작성자',
    sortable: true,
    valueRenderAs(rowData) {
      return rowData.creator?.name;
    },
  },
  {
    field: 'creationDate',
    label: '작성일자',
    sortable: true,
    valueRenderAs: (rowData) => convertDateWithFormat(rowData.creationDate as string, 'YYYY-MM-DD HH:mm'),
  },
];

export enum EMyJobInquiryParamsEnum {
  divisionType = 'type',
  states = 'states',
  condition = 'cond',
  conditionValue = 'condVal',
  category = 'cat',
  messageType = 'msgType',
  sourceSystemCodeList = 'sscl',
  targetSystemCodeList = 'tscl',
  handlingType = 'hdlType',
  responseType = 'resType',
  fromDate = 'from',
  inUse = 'inUse',
  toDate = 'to',
  approvalDateFrom = 'approvalDateFrom',
  approvalDateTo = 'approvalDateTo',
  periodType = 'periodType',
}

export const stateMappings: Record<string, StateListEnum> = {
  SAVED: StateListEnum.SAVED,
  REGISTERED: StateListEnum.REGISTERED,
  DELETED: StateListEnum.DELETED,
  APPROVAL_IN_PROGRESS: StateListEnum.APPROVAL_IN_PROGRESS,
  DEPLOYED: StateListEnum.DEPLOYED,
  APPROVAL_REJECTED: StateListEnum.APPROVAL_REJECTED,
  DEPLOY_ERROR: StateListEnum.DEPLOY_ERROR,
};

export const stateDefaultValuesList = {
  interface: [
    StateListEnum.SAVED,
    StateListEnum.REGISTERED,
    StateListEnum.APPROVAL_IN_PROGRESS,
    StateListEnum.APPROVAL_REJECTED,
    StateListEnum.DEPLOYED,
    StateListEnum.DEPLOY_ERROR,
  ],
  message: [StateListEnum.SAVED, StateListEnum.REGISTERED],
};

export const defaultQueryParam = {
  type: divisionTypeOptions[0].value,
  [EMyJobInquiryParamsEnum.condition]: interfaceConditionOptions[2].value,
  [EMyJobInquiryParamsEnum.conditionValue]: '',
  [EMyJobInquiryParamsEnum.category]: '',
  [EMyJobInquiryParamsEnum.messageType]: [],
  [EMyJobInquiryParamsEnum.sourceSystemCodeList]: '',
  [EMyJobInquiryParamsEnum.targetSystemCodeList]: '',
  [EMyJobInquiryParamsEnum.handlingType]: '',
  [EMyJobInquiryParamsEnum.responseType]: '',
  [EMyJobInquiryParamsEnum.states]: [],
  [EMyJobInquiryParamsEnum.fromDate]: '',
  [EMyJobInquiryParamsEnum.toDate]: '',
  [EMyJobInquiryParamsEnum.inUse]: 'true',
  [EMyJobInquiryParamsEnum.periodType]: interfacePeriodTypeOptions[0].value,
};

export const interfaceFilterDefaultValues: SearchParamsType = {
  ...defaultQueryParam,
  type: divisionTypeOptions[0].value,
  states: stateDefaultValuesList.interface,
};

export const messageFilterDefaultValues: SearchParamsType = {
  ...defaultQueryParam,
  type: divisionTypeOptions[1].value,
  states: stateDefaultValuesList.message,
};

export const totalOptionValue = allDropdownOptions.value;

export const systemCodeDefaultDescription = '시스템 코드를 검색하면 코드가 입력됩니다.';
