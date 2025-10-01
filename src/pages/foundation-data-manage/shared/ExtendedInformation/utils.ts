import { UseFormReturn } from 'react-hook-form';

import {
  CreateMessageTypeFieldRequestDto,
  FieldOptionDto,
  MessageTypeDto,
  MessageTypeFieldInputTypeEnum,
} from '@/apis/generated/data-contracts';
import { BasicInfoModel } from '@/pages/foundation-data-manage/shared/ExtendedInformation/model';
import { TExInfoManageData } from '@/pages/foundation-data-manage/shared/ExtendedInformation/type';
import { convertBooleanString } from '@/utils/helpers/format';

const inputMethodsType = MessageTypeFieldInputTypeEnum.TEXT;

const convertInputToRequestParams = (inputString: string): FieldOptionDto[] => {
  const splitOptionsSymbol = ';';
  const splitLabelValueSymbol = ',';
  const optionSets = inputString.split(splitOptionsSymbol);

  const result: FieldOptionDto[] = [];

  optionSets.forEach((optionSet) => {
    const option = optionSet.split(splitLabelValueSymbol);
    if (option.length === 2) {
      const [label, value] = option;
      result.push({ label, value });
    }
  });

  return result;
};

const handleFormatTableData = <T>(dto: CreateMessageTypeFieldRequestDto[], startIndex = 1): T[] => {
  return dto.map((item, index) => {
    if (item.optionList && typeof item.optionList === 'string') {
      item.optionList = convertInputToRequestParams(item.optionList as string);
    }

    if (item.mandatory) {
      item.mandatory = Boolean(item.mandatory);
    }

    item.sequence = startIndex + index;

    const filteredItem = {};

    Object.entries(item).forEach(([key, value]) => {
      if (value) {
        filteredItem[key] = value;
      }
    });

    return { ...filteredItem, referencingCommonCode: item.referencingCommonCode, sequence: item.sequence } as T;
  });
};

const convertOptionResponseToInputValue = (fieldOptions: FieldOptionDto[]): string => {
  return fieldOptions.map((option) => `${option.label},${option.value};`).join('');
};

const getFormDataAndCheckValidation = async (
  formRef: UseFormReturn<TExInfoManageData>
): Promise<{ formData: CreateMessageTypeFieldRequestDto[]; isValid: boolean }> => {
  const formData = formRef.getValues().formData as CreateMessageTypeFieldRequestDto[];
  const isValid = await formRef.trigger();
  return { formData, isValid };
};

const transformBasicData = (values: BasicInfoModel): MessageTypeDto => ({
  ...values,
  inUse: convertBooleanString(values.inUse),
  priority: Number(values.priority),
});

export {
  convertOptionResponseToInputValue,
  getFormDataAndCheckValidation,
  handleFormatTableData,
  inputMethodsType,
  transformBasicData,
};
