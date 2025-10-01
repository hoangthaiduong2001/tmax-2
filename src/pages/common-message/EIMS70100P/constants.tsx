import { MessageInfoDto } from '@/apis/generated/data-contracts';
import { CommonMessageDto } from '@/pages/common-message/EIMS70100P/CommonMessageDto';
import { TMessageFilterFormType } from '@/pages/common-message/EIMS70100P/types';
import { paths } from '@/routes/paths';

import { allDropdownOptions, booleanStringOptions } from '@/constants/common';
import { TBreadcrumb } from '@/types/breadcrumb';
import { IOption, TFilterCondition } from '@/types/common';
import { ITableViewColumnOption } from '@/types/tableView';

export const conditionOptions: IOption[] = [
  { value: 'name', label: '공통메시지명' },
  { value: 'messageId', label: '공통메시지ID' },
  { value: 'creator', label: '작성자' },
];

export const progressStatusOptions: IOption[] = [
  { ...allDropdownOptions },
  {
    label: '저장완료',
    value: 'SAVED',
  },
  {
    label: '등록완료',
    value: 'REGISTERED',
  },
  {
    label: '삭제',
    value: 'DELETED',
  },
];

export const dataList: CommonMessageDto[] = [
  {
    column1: '10',
    column2: 'BCA02031_COMMON',
    column3: '담보관리',
    column4: 'MCI',
    column5: 'NEXT_코어',
    column6: 'JSON',
    column7: '온라인',
    column8: '동기',
    column9: '오류',
    column10: '김신한',
    column11: '2023-05-30 13:00',
    column12: '김수현',
    column13: '2023-05-30 13:00',
  },
  {
    column1: '9',
    column2: 'BCA02031_COMMON',
    column3: '수신기타관리',
    column4: 'FEP',
    column5: 'NEXT_코어',
    column6: 'DJD',
    column7: '온라인',
    column8: '비동기',
    column9: '결재대기',
    column10: '김신한',
    column11: '2023-05-30 13:00',
    column12: '김수현',
    column13: '-',
  },
  {
    column1: '8',
    column2: 'BCA02031_COMMON',
    column3: '심사승인',
    column4: 'MC_01',
    column5: 'NEXT_코어',
    column6: 'JSON',
    column7: '온라인',
    column8: '비동기',
    column9: '결재대기',
    column10: '김신한',
    column11: '2023-05-30 13:00',
    column12: '김수현',
    column13: '-',
  },
  {
    column1: '7',
    column2: 'BCA02031_COMMON',
    column3: '상담신청',
    column4: 'MC_01',
    column5: 'NEXT_코어',
    column6: 'JSON',
    column7: '사용',
    column8: '비동기',
    column9: '결재대기',
    column10: '김신한',
    column11: '2023-05-30 13:00',
    column12: '김수현',
    column13: '-',
  },
  {
    column1: '6',
    column2: 'BCA02031_COMMON',
    column3: '상담신청',
    column4: 'MC_01',
    column5: 'NEXT_코어',
    column6: 'JSON',
    column7: '사용',
    column8: '비동기',
    column9: '결재대기',
    column10: '김신한',
    column11: '2023-05-30 13:00',
    column12: '김수현',
    column13: '-',
  },
  {
    column1: '5',
    column2: 'BCA02031_COMMON',
    column3: '상담신청',
    column4: 'MC_01',
    column5: 'NEXT_코어',
    column6: 'JSON',
    column7: '사용',
    column8: '동기',
    column9: '저장완료',
    column10: '김신한',
    column11: '2023-05-30 13:00',
    column12: '김수현',
    column13: '2023-05-30 13:00',
  },
  {
    column1: '4',
    column2: 'BCA02031_COMMON',
    column3: '상담신청',
    column4: 'MC_01',
    column5: 'NEXT_코어',
    column6: 'JSON',
    column7: '사용',
    column8: '비동기',
    column9: '오류',
    column10: '김신한',
    column11: '2023-05-30 13:00',
    column12: '김수현',
    column13: '2023-05-30 13:00',
  },
  {
    column1: '3',
    column2: 'BCA02031_COMMON',
    column3: '상담신청',
    column4: 'MC_01',
    column5: 'NEXT_코어',
    column6: 'JSON',
    column7: '사용',
    column8: '동기',
    column9: '저장완료',
    column10: '김신한',
    column11: '2023-05-30 13:00',
    column12: '김수현',
    column13: '-',
  },
  {
    column1: '2',
    column2: 'BCA02031_COMMON',
    column3: '상담신청',
    column4: 'MC_01',
    column5: 'NEXT_코어',
    column6: 'JSON',
    column7: '사용',
    column8: '동기',
    column9: '저장완료',
    column10: '김신한',
    column11: '2023-05-30 13:00',
    column12: '김수현',
    column13: '-',
  },
  {
    column1: '1',
    column2: 'BCA02031_COMMON',
    column3: '상담신청',
    column4: 'MC_01',
    column5: 'NEXT_코어',
    column6: 'JSON',
    column7: '사용',
    column8: '동기',
    column9: '저장완료',
    column10: '김신한',
    column11: '2023-05-30 13:00',
    column12: '김수현',
    column13: '-',
  },
];
export const columnViewOptions: ITableViewColumnOption<MessageInfoDto>[] = [
  {
    field: 'messageId',
    label: '공통 메시지 ID',
    type: 'text',
    width: 164,
    sortable: true,
  },
  {
    field: 'name',
    label: '공통 메시지명',
    type: 'text',
    sortable: true,
  },
  {
    field: 'businessSystemCode',
    label: '업무 시스템 코드',
    type: 'text',
    sortable: true,
  },
  {
    field: 'businessSystemCodeName',
    label: '업무 시스템',
    type: 'text',
    sortable: true,
  },
  {
    field: 'formatNames',
    label: '메시지 타입',
    type: 'text',
    valueRenderAs(rowData) {
      return rowData.formatNames?.map((format) => format).join(', ');
    },
  },
  {
    field: 'inUse',
    label: '사용여부',
    valueRenderAs: (rowData) => <>{rowData.inUse ? booleanStringOptions[0].label : booleanStringOptions[1].label}</>,
  },
  {
    field: 'creator',
    label: '작성자',
    type: 'text',
    sortable: true,
    valueRenderAs(rowData) {
      return rowData.creator?.name;
    },
  },
];

export const breadcrumbs: TBreadcrumb[] = [
  {
    title: '공통메시지 관리',
    path: paths.commonMessage.index,
  },
];

export const filterDefaultValues: TMessageFilterFormType = {
  businessSystemCode: undefined,
  format: 'all',
  inUse: true,
  states: [],
};

export const searchDropdownGroupFields = ['approver', 'name', 'messageId', 'creator'];

export const filterPanelDefaultCondition: TFilterCondition = {
  key: conditionOptions[0].value,
  value: '',
};
