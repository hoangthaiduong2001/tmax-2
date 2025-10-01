import { ReactNode } from 'react';

import { SaveMessageFieldRequestFieldTypeEnum } from '@/apis/generated/data-contracts';
import { TCommonHeaderMessageCreateDto } from '@/pages/demo/tableForm/type';
import { formatCapitalize } from '@/utils/helpers/format';

import { booleanYesNoOptions } from '@/constants/common';
import { IOption, IPlainObject } from '@/types/common';
import { TTableFormColumn } from '@/types/tableForm';

export const initFormValue: TCommonHeaderMessageCreateDto = {
  sequence: 0,
  level: 1,
  physicalName: '',
  logicalName: '',
  length: '',
  decimalSize: '',
  defaultValue: '',
  comments: '',
  arraySize: '',
  include: '',
  fieldType: '',
};

const variableDropdownOption: IOption<string>[] = [
  {
    value: 'variable',
    label: 'Variable',
  },
  {
    value: 'not',
    label: 'Not',
  },
];

export const messageTypeOptions: IOption<string>[] = Object.keys(SaveMessageFieldRequestFieldTypeEnum).map((item) => {
  return {
    label: formatCapitalize(item),
    value: SaveMessageFieldRequestFieldTypeEnum[item],
  };
});

export const columnOptionsCreateHeaderMessage = ({
  renderFieldTypeCell,
  renderPropertiesCell,
}: {
  renderFieldTypeCell?: (index: number) => ReactNode;
  renderPropertiesCell?: (index: number) => ReactNode;
}): TTableFormColumn<IPlainObject>[] => [
  {
    field: 'level',
    label: 'Lv',
    type: 'text',
    isSticky: true,
    width: 40,
  },
  {
    field: 'physicalName',
    label: '물리명',
    type: 'input',
    isSticky: true,
    width: 120,
  },
  {
    field: 'logicalName',
    label: '논리명',
    type: 'input',
    isSticky: true,
    width: 120,
  },
  {
    field: 'fieldType',
    label: '타입',
    isSticky: true,
    width: 120,
    valueRenderAs: renderFieldTypeCell,
  },
  {
    field: 'length',
    label: '길이',
    type: 'input',
    isSticky: true,
    width: 70,
  },

  {
    field: 'decimalSize',
    label: '소수',
    type: 'input',
    isSticky: true,
    width: 70,
  },
  {
    field: 'defaultValue', // not match
    label: '기본값',
    type: 'input',
    isSticky: true,
    width: 70,
  },
  {
    field: 'comments', //'repeatType', // not match
    label: '반복타입',
    type: 'dropdown',
    optionData: variableDropdownOption,
    width: 120,
  },
  {
    field: 'arraySize', //'repeatTimes', // not match
    label: '반복횟수',
    type: 'input',
    width: 120,
  },
  {
    field: 'mask',
    label: '마스킹',
    type: 'dropdown',
    optionData: booleanYesNoOptions,
    width: 90,
  },
  {
    field: 'encryption',
    label: '필드암호화',
    type: 'dropdown',
    optionData: booleanYesNoOptions,
    width: 110,
  },

  {
    field: 'include', // 'metaCheck', // not match
    label: '메타체크',
    type: 'text',
    width: 200,
  },
  {
    field: 'properties',
    label: 'Encode(JSO Data)',
    type: 'text',
    width: 200,
    valueRenderAs: renderPropertiesCell,
  },
];
