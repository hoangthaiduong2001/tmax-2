import { TBreadcrumb } from '@/types/breadcrumb';
import { IOption } from '@/types/common';

export const initialValuesFormUsage = {
  field1: '',
  field2: '',
  field3: '',
  field4: [],
  field5: '',
  field6: '',
};

export const field3RadioOption: IOption[] = [
  {
    label: 'true',
    value: 'true',
  },
  {
    label: 'false',
    value: 'false',
  },
];

export const field3CheckboxOptions: IOption[] = [
  {
    label: 'all',
    value: 'all',
  },
  {
    label: 'option1',
    value: 'option1',
  },
  {
    label: 'option2',
    value: 'option2',
  },
];

export const formUsageBreadcrumbs: TBreadcrumb[] = [
  {
    title: 'Demo',
    path: '/demo',
  },
  {
    title: 'Form Usage',
    path: '/demo/form',
  },
];
