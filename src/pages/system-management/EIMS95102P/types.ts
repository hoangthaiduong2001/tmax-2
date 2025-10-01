import { ExtensionPropertyPageQueryResourceTypeEnum } from '@/apis/generated/data-contracts';
import { totalOptionValue } from '@/pages/system-management/EIMS95102P/constants';

export type TFilterSearchRequest = {
  resourceType?: ExtensionPropertyPageQueryResourceTypeEnum | typeof totalOptionValue;
  interfaceType: string;
  handlingType: string;
  responseType: string;
};
