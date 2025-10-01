import { GetBusinessSystemCodeDataDto, SearchOptionEnum } from '@/apis/generated/data-contracts';

import { ITableViewColumnOption } from '@/types/tableView';

export const systemCodeSearchOptions = [
  {
    label: '코드명',
    value: SearchOptionEnum.NAME,
  },
  {
    label: '코드',
    value: SearchOptionEnum.CODE,
  },
];

export const systemCodeInitialValues = {
  searchOption: systemCodeSearchOptions[0].value,
  keyword: '',
};

export const systemCodeColumnOptions: ITableViewColumnOption<GetBusinessSystemCodeDataDto>[] = [
  {
    field: 'code',
    label: '코드',
    width: 50,
  },
  {
    field: 'name',
    label: '코드명',
    width: 70,
    valueRenderAs: (rowData) => rowData?.name || rowData?.code,
  },
];

export const ROOT_NAME = 'root';
