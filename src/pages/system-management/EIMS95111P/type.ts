import { DeploySystemTypeEnum } from '@/apis/generated/data-contracts';

export type DeploySystemDto = {
  deployServerCode?: string;
  inUse?: string;
  type: DeploySystemTypeEnum;
  linkSystemCode?: string;
  businessSystemCodes?: string[];
  urls?: string[];
  validLinkSystemType?: boolean;
  validBusinessSystemType?: boolean;
};

export type DeploySystemInitValues = DeploySystemDto & {
  inputBusinessSystem?: string[];
  inputDeployServerCode?: string;
};
