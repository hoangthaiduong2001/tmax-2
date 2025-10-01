import { StatesEnum } from '@/apis/generated/data-contracts';

import { BooleanString } from '@/constants/enum';
import { IOption } from '@/types/common';

export const COOKIE_EXPIRE_TIME = 60; // 7 days
export const COOKIE_EXPIRE_TIME_ONE_YEAR = 365; // 365 days
export const MIN_DATE = '1900-01-01';

export const booleanStringOptions: IOption<string>[] = [
  {
    label: '사용',
    value: BooleanString.TRUE,
  },
  {
    label: '미사용',
    value: BooleanString.FALSE,
  },
];

export const booleanYesNoOptions: IOption<string>[] = [
  {
    label: 'Y',
    value: BooleanString.TRUE,
  },
  {
    label: 'N',
    value: BooleanString.FALSE,
  },
];

export const allDropdownOptions: IOption<string> = {
  label: '전체',
  value: 'all',
};

export const messageTypeOptions: IOption<string>[] = [
  {
    label: '선택 안 함',
    value: 'NOT',
  },
];

export const messageStatesOptions: IOption<string>[] = [
  { ...allDropdownOptions },
  {
    label: '저장완료',
    value: StatesEnum.SAVED,
  },
  {
    label: '등록완료',
    value: StatesEnum.REGISTERED,
  },
  {
    label: '삭제',
    value: StatesEnum.DELETED,
  },
];

export const nameIdUserSearchOptions: IOption<string>[] = [
  {
    ...allDropdownOptions,
  },
  {
    label: '공통메시지명',
    value: 'commonMessageName',
  },
  {
    label: '공통메시지 ID',
    value: 'commonMessageID',
  },
  {
    label: '작성자',
    value: 'user',
  },
];

export enum interfaceType {
  MCI = 'MCI',
  EAI = 'EAI',
  FEP = 'FEP',
}

export enum basicInfoViewType {
  CommonMessage = 'COMMON_MESSAGE',
  Message = 'MESSAGE',
}

export const interfaceTypeOptions: IOption<string>[] = [
  { ...allDropdownOptions },
  { value: interfaceType.MCI, label: interfaceType.MCI },
  { value: interfaceType.EAI, label: interfaceType.EAI },
  { value: interfaceType.FEP, label: interfaceType.FEP },
];
