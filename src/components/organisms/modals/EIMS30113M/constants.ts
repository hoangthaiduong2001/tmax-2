import { CommonCodeFilterFormType } from '@/components/organisms/modals/EIMS30113M/types';

import { CommonCodeInfoDto } from '@/apis/generated/data-contracts';

import { IPlainObject } from '@/types/common';
import { ITableViewColumnOption } from '@/types/tableView';

export const selectSearchCommonCodeOptions = [
  {
    label: '공통코드ID',
    value: 'code',
  },
  {
    label: '공통코드명',
    value: 'name',
  },
  {
    label: '작성자',
    value: 'creator',
  },
];

export const initialSearchValues = {
  select: selectSearchCommonCodeOptions[0].value,
  field: '',
};

export const initialDirectInput: CommonCodeInfoDto = {
  code: '',
  name: '',
};

export const columnCommonCode: ITableViewColumnOption<IPlainObject>[] = [
  {
    field: 'code',
    label: '공통코드 ID',
    sortable: false,
  },
  {
    field: 'name',
    label: '공통코드명',
    sortable: false,
  },
  {
    field: 'comments',
    label: '공통코드 설명',
    sortable: false,
  },
  {
    field: 'creator',
    label: '작성자',
    sortable: false,
    valueRenderAs(rowData) {
      return rowData.creator?.name;
    },
  },
];

export const filterCommonCodeDefaultValues: CommonCodeFilterFormType = {
  code: '',
  name: '',
  creator: '',
};
