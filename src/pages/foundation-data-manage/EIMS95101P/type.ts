import { CommonCodeInfoDto } from '@/apis/generated/data-contracts';

export type CommonFilterRequest = {
  code?: string;
  name?: string;
  creator?: string;
  inUse?: boolean;
};

export type CommonCodeTableDto = CommonCodeInfoDto;

export type SearchFormType = {
  code?: string;
  name?: string;
  creator?: string;
  inUse: boolean;
};

export interface CommonCodeSearchFormProps {
  onSubmitForm: (values: SearchFormType) => void;
  defaultConditions: SearchFormType;
}
