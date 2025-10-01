import { StatesEnum } from '@/apis/generated/data-contracts';

export type TMessageFilterFormType = {
  businessSystemCode?: string;
  format?: string;
  inUse?: boolean;
  states?: StatesEnum[];
};

export type TMessageConditionFormType = {
  approver?: string;
  name?: string;
  messageId?: string;
  creator?: string;
};

export type TFilterProps = {
  onChange: (formValue: TMessageFilterFormType) => void;
};
