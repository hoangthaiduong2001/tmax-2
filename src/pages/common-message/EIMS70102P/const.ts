import { IOption } from '@/types/common';

export const messageDetailFields: IOption<string>[] = [
  {
    label: '공통메시지 ID',
    value: 'messageId',
  },
  {
    label: '공통메시지명',
    value: 'name',
  },
  {
    label: '총 길이',
    value: 'length',
  },
  {
    label: '사용여부',
    value: 'inUse',
  },
  {
    label: '설명',
    value: 'comments',
  },
  {
    label: '버전정보',
    value: 'version',
  },
];
