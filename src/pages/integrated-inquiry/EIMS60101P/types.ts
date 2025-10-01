interface IBasicData {
  id: string;
  name: string;
  length: string;
  inUse: string;
  comments: string;
  version: string;
  messageType: string;
  messageEncoding: string;
  nullHandlingMethod: string;
  unmarShallExceptionIgnore: string;
  objectName: string;
  businessSystemCode: string;
  useCommonMessage: string;
  useTopMessage: string;
}

interface IMessageTable {
  id: number;
  no: number;
  level: number;
  physicalName: string;
  logicalName: string;
  type: string;
  length: number;
  decimal: number;
  default: string;
  repeatType: string;
  repeatTimes: string;
  masking: string;
  fieldEncrypt: string;
  extenInfo1: string;
  extenInfo2: string;
}

export type { IBasicData, IMessageTable };
