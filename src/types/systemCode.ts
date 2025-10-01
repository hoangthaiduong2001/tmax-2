import { ValidationArguments } from 'class-validator';

import IsLargerThanWithCondition from '@/utils/decorators/IsLargerThanWithCondition';

import { systemCodeSearchOptions } from '@/constants/systemCode';

export class CSystemCode {
  'searchOption': string;

  @IsLargerThanWithCondition(3, 'search option', [systemCodeSearchOptions[1].value], {
    message: (args: ValidationArguments) => {
      if (args.value.length < 3) {
        return 'Please enter at least 3 characters';
      } else {
        return 'Please enter alphabet characters only';
      }
    },
  })
  keyword: string;
}

export type ISystemCode = {
  no: number;
  code: string;
  codeName: string;
  resourceId: string;
};
