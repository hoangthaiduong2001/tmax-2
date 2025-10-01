import { InterfaceIdRuleSettingModel } from '@/pages/system-management/EIMS95104P/model';

export interface ITableCreateInterface {
  code: string;
  digit: string;
  stringIndex: string;
  fillEmptySpace: string;
  emptyPlaceValue: string;
}

export type TInterfaceIdFieldData = {
  formData: InterfaceIdRuleSettingModel[];
};

export type TFormField = 'type' | 'level' | 'code' | 'digit' | 'stringIndexType' | 'emptyValue';
