import { ReactNode } from 'react';

import { SaveMessageFieldRequestFieldTypeEnum } from '@/apis/generated/data-contracts';
import { formatCapitalize } from '@/utils/helpers/format';

import { booleanYesNoOptions } from '@/constants/common';
import { IOption, IPlainObject } from '@/types/common';
import { TTableFormColumn } from '@/types/tableForm';

export const messageTypeOptions = (isUseInclude?: boolean): IOption<string>[] =>
  Object.keys(SaveMessageFieldRequestFieldTypeEnum)
    .reduce((acc, cur) => {
      const item = {
        label: formatCapitalize(cur),
        value: SaveMessageFieldRequestFieldTypeEnum[cur],
      };

      if (isUseInclude || SaveMessageFieldRequestFieldTypeEnum[cur] !== SaveMessageFieldRequestFieldTypeEnum.INCLUDE) {
        acc.push(item as IOption<string>);
      }
      return acc;
    }, [] as IOption<string>[])
    .reverse();

export const columnOptionsCreateHeaderMessage = ({
  renderFieldTypeCell,
  renderRepeatTypeCell,
}: {
  renderFieldTypeCell?: (index: number) => ReactNode;
  renderRepeatTypeCell?: (index: number) => ReactNode;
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
    maxLength: 50,
  },
  {
    field: 'logicalName',
    label: '논리명',
    type: 'input',
    isSticky: true,
    width: 120,
    maxLength: 50,
  },
  {
    field: 'fieldType',
    label: '타입',
    isSticky: true,
    width: 115,
    type: 'text',
    isHaveReadOnly: true,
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
    field: 'defaultValue',
    label: '기본값',
    type: 'input',
    isSticky: true,
    width: 70,
  },
  {
    field: 'repeatType',
    label: '반복타입',
    width: 80,
    valueRenderAs: renderRepeatTypeCell,
  },
  {
    field: 'arraySize',
    label: '반복횟수',
    type: 'input',
    width: 120,
  },
  {
    field: 'mask',
    label: '마스킹',
    type: 'dropdown',
    optionData: booleanYesNoOptions,
    width: 120,
  },
  {
    field: 'encryption',
    label: '필드암호화',
    type: 'dropdown',
    optionData: booleanYesNoOptions,
    width: 110,
  },

  {
    field: 'metaCheck',
    label: '메타체크',
    type: 'text',
    width: 120,
  },
];
