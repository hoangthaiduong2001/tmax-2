import {
  CreateExtensionPropertyRequestDto,
  CreateExtensionPropertyRequestResourceTypeEnum,
  MessageTypeFieldDto,
  MessageTypeFieldInputTypeEnum,
  MessageTypeFieldTypeEnum,
} from '@/apis/generated/data-contracts';
import { paths } from '@/routes/paths';

import { TBreadcrumb } from '@/types/breadcrumb';
import { IOption } from '@/types/common';

export const initialValues: CreateExtensionPropertyRequestDto = {
  resourceType: CreateExtensionPropertyRequestResourceTypeEnum.INTERFACE,
  interfaceType: '',
  handlingType: '',
  responseType: '',
  priority: 0,
  comments: '',
  fields: [],
};

export const exInfoManageBreadcrumb: TBreadcrumb[] = [
  {
    title: '시스템 관리',
    path: paths.system.index,
  },
  {
    title: '확장정보 관리',
    path: paths.system.extendedInformation.index,
  },
  {
    title: '확장정보 등록',
    path: paths.system.extendedInformation.create,
  },
];

export const resourceTypeOptions: IOption[] = [
  {
    label: '인터페이스',
    value: CreateExtensionPropertyRequestResourceTypeEnum.INTERFACE,
  },
  {
    label: '타겟',
    value: CreateExtensionPropertyRequestResourceTypeEnum.TARGET_SYSTEM,
  },
  {
    label: '소스',
    value: CreateExtensionPropertyRequestResourceTypeEnum.SOURCE_SYSTEM,
  },
];

export const initialValueTable: MessageTypeFieldDto = {
  type: MessageTypeFieldTypeEnum.MESSAGE_PROPERTY,
  code: '',
  name: '',
  inputType: MessageTypeFieldInputTypeEnum.SELECT_BOX,
};
