import { MaxLength } from 'class-validator';

import { StateListEnum } from '@/apis/generated/data-contracts';
import { EMyJobInquiryParamsEnum } from '@/pages/integrated-inquiry/EIMS60100P/const';

import { errorMessages } from '@/constants/errorMessage';

export type SearchParamsType = {
  [EMyJobInquiryParamsEnum.divisionType]: string;
  [EMyJobInquiryParamsEnum.condition]: string;
  [EMyJobInquiryParamsEnum.conditionValue]: string;
  [EMyJobInquiryParamsEnum.category]: string;
  [EMyJobInquiryParamsEnum.messageType]: string[];
  [EMyJobInquiryParamsEnum.sourceSystemCodeList]: string;
  [EMyJobInquiryParamsEnum.targetSystemCodeList]: string;
  [EMyJobInquiryParamsEnum.handlingType]: string;
  [EMyJobInquiryParamsEnum.responseType]: string;
  [EMyJobInquiryParamsEnum.states]: (string | StateListEnum)[];
  [EMyJobInquiryParamsEnum.fromDate]: string;
  [EMyJobInquiryParamsEnum.toDate]: string;

  [EMyJobInquiryParamsEnum.inUse]?: string;
  [EMyJobInquiryParamsEnum.approvalDateFrom]?: string;
  [EMyJobInquiryParamsEnum.approvalDateTo]?: string;
  [EMyJobInquiryParamsEnum.periodType]: string;
  pageNumber?: number;
  pageSize?: number;
  sortKey?: string;
  sortType?: string;
};

export class SearchParamsModel {
  type: string;
  states: (string | StateListEnum)[];
  cond: string;

  @MaxLength(50, { message: errorMessages.maxLength(50) })
  condVal: string;

  cat: string;
  msgType: string[];
  sscl: string;
  tscl: string;
  hdlType: string;
  resType: string;
  from: string;
  to: string;
  inUse?: string;
  pageNumber?: number;
  pageSize?: number;
  sortKey?: string;
  sortType?: string;
}
