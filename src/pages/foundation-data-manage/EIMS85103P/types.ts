import { TMessageFieldDto } from '@/components/organisms/commonMessageTableForm/type';

export type TSaveCommonHeaderMessagePayloadDto = {
  interfaceType: string;
  externalAgencyCode?: string;
  resourceId?: number;
  messageId: string;
  name?: string;
  comments?: string;
  inUse: string;
  messageFields: TMessageFieldDto[];
};
