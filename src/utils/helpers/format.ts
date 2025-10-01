import { PropertyDto, PropertyTypeEnum, SaveMessageFieldRequestFieldTypeEnum } from '@/apis/generated/data-contracts';

import { BooleanString } from '@/constants/enum';
import { rowsPerPageOptionsDefault } from '@/constants/table';
import { IOption, IPlainObject } from '@/types/common';

export const getPrettyJsonString = (jsonString = '') => {
  if (!jsonString.trim()) {
    return '';
  } else {
    return JSON.stringify(JSON.parse(jsonString), null, 2);
  }
};

export const getLabel = (rowValue: string, dataOptions: IOption<string>[]) => {
  return dataOptions.find((item) => item.value === rowValue)?.label || rowValue;
};

export const isJsonFormat = (jsonString = ''): boolean => {
  if (!jsonString.trim()) {
    return true;
  } else {
    let isValid = false;
    try {
      const value = JSON.stringify(JSON.parse(jsonString), null, 2);
      if (value) {
        isValid = true;
      }
    } catch (error) {
      isValid = false;
    }
    return isValid;
  }
};

export const getURLObjectFromLink = (url: string): URL => {
  return new URL(url);
};

export const getObjectValuesByKey = (arr: IPlainObject[], key: string): string[] => {
  return arr.map((object) => `${object[key]}`);
};

export const convertBooleanString = (booleanStr: BooleanString | string | undefined): boolean => {
  return booleanStr === BooleanString.TRUE;
};

export const isTypeCustom = <T>(value: string | number | T): value is T => {
  return typeof value === 'object';
};

export const overrideDefaultValue = <T extends IPlainObject>(
  defaultValue: T,
  data: IPlainObject = {},
  otherOptionFields: string[] = [] // use this option for those fields are not included in default value
): T => {
  const newObjectData = Object.entries(defaultValue).reduce((acc, cur) => {
    const [fieldName, fieldValue] = cur;
    const dataFieldValue = data[fieldName];

    acc[fieldName] = dataFieldValue !== undefined && dataFieldValue !== null ? dataFieldValue : fieldValue;

    return acc;
  }, {});

  otherOptionFields.map((fieldName) => {
    const dataFieldValue = data[fieldName];

    if (dataFieldValue !== undefined) {
      newObjectData[fieldName] = dataFieldValue;
    }
  });

  return newObjectData as T;
};

export const removeProperties = <TData extends IPlainObject>(
  data?: TData,
  exceptKeys: string[] = []
): undefined | TData => {
  const newData = Object.entries(data || {})?.reduce((acc, [key, value]) => {
    if (!exceptKeys.includes(key)) {
      acc[key] = value;
    }
    return acc;
  }, {});

  return Object.keys(newData).length ? (newData as TData) : undefined;
};

export const removeOnlyDisplayProps = <TData extends IPlainObject>(data: TData[], isUseSequence?: boolean): TData[] => {
  const result: TData[] = [];

  data.map((item) => {
    const newData = Object.entries(item || {}).reduce((acc, [key, value]) => {
      if (!['repeatType', 'metaCheck', 'isReadOnly'].includes(key)) {
        acc[key] = value;
      }

      return acc;
    }, {});

    if (!item?.isReadOnly) {
      result.push({ ...newData, ...(isUseSequence ? { sequence: result.length } : {}) } as TData);
    }
  });

  return result;
};

export const formatCapitalize = (item?: string): string => {
  if (!item) {
    return '';
  }

  return item.charAt(0).toUpperCase() + item.slice(1).toLowerCase();
};

export const isSubObject = <TData extends IPlainObject, TCompare extends IPlainObject>(
  oldValue: TData,
  newValue: TCompare
): boolean => {
  const listKeyObjectCompare = Object.keys(newValue);

  if (!listKeyObjectCompare.length && !Object.keys(oldValue).length) {
    return false;
  }

  return listKeyObjectCompare.every((key) => {
    if (Array.isArray(oldValue[key]) && Array.isArray(newValue[key])) {
      return JSON.stringify(oldValue[key].sort()) === JSON.stringify(newValue[key].sort());
    }

    if (typeof oldValue[key] === 'object' && typeof newValue[key] === 'object') {
      return isSubObject(oldValue[key], newValue[key]);
    }

    return oldValue[key] === newValue[key];
  });
};

export const removeEmptyProperties = <TData extends IPlainObject>(
  data: IPlainObject,
  ignoreObjectKeys?: string[]
): TData => {
  const newData = Object.entries(data).reduce((acc, [key, value]) => {
    let newValue = value;

    if (typeof newValue === 'string') {
      newValue = value?.trim();
    }

    if (ignoreObjectKeys?.includes(key)) {
      return acc;
    }

    if (newValue !== undefined && newValue !== null && newValue !== '' && key) {
      acc[key] = newValue;
    }

    if (Array.isArray(newValue)) {
      if (!newValue.length) {
        return acc;
      }
    }

    return acc;
  }, {});

  return newData as TData;
};

//*******************************************************************************//
//***************************/ ***_EXAMPLE_CODE_*** \ ***************************//
// const errorObject = {                                                         //
//   resourceSystem: {                                                           //
//     systemCode: '',                                                           //
//     requestMessage: {                                                         //
//       messageField: [                                                         //
//         { code: 'ERROR_001', message: 'This field is require!' },             //
//         {                                                                     //
//           code: 'ERROR_002',                                                  //
//           message: 'Please input number only!',                               //
//         },                                                                    //
//       ],                                                                      //
//     },                                                                        //
//   },                                                                          //
// };                                                                            //
//                                                                               //
// const controlPath = 'resourceSystem.requestMessage.messageField';             //
// const nestedObj = getNestedObjectPropertyFromPath(controlPath,errorObject )   //
//                                                                               //
// console.log(nestedObj) =>                                                     //
// [                                                                             //
//   { code: 'ERROR_001', message: 'This field is require!' },                   //
//   {                                                                           //
//     code: 'ERROR_002',                                                        //
//     message: 'Please input number only!',                                     //
//   },                                                                          //
// ],                                                                            //
//*******************************************************************************//
export const getNestedObjectPropertyFromPath = <TData extends IPlainObject>(path: string, obj: TData) => {
  const properties = path.split('.');

  return properties.reduce((acc, cur) => acc?.[cur], { ...obj });
};

export const convertToOptionList = (
  data: IPlainObject[] | undefined,
  labelName: string,
  valueName: string,
  isUpperCase?: boolean
): IOption<string>[] => {
  let result: IOption<string>[] = [];
  if (!data) {
    return result;
  }

  result =
    data.map((item) => {
      return {
        label: isUpperCase ? item[labelName].toUpperCase() : item[labelName],
        value: item[valueName]?.toString(),
      };
    }) || [];

  return result;
};

export const formatPageSize = (pageSize?: number): number => {
  if (typeof pageSize !== 'number') {
    return rowsPerPageOptionsDefault[0];
  }

  return rowsPerPageOptionsDefault.includes(pageSize) ? pageSize : rowsPerPageOptionsDefault[0];
};

export const formatSearchParam = <TSearchParams extends IPlainObject, TDefault extends IPlainObject>(
  values: TSearchParams,
  defaultValues: TDefault
): TDefault => {
  return Object.keys(defaultValues).reduce((acc, cur) => {
    if (values?.[cur]) {
      if (Array.isArray(defaultValues?.[cur])) {
        acc[cur] = values[cur];
        return acc;
      }
      if (Array.isArray(values[cur])) {
        acc[cur] = values[cur][0];
        return acc;
      }

      acc[cur] = values[cur];
    }

    return acc;
  }, {}) as TDefault;
};

export const formatPropertyList = <TData extends IPlainObject>(data: TData[]): PropertyDto[] => {
  return (data || []).map(
    (item) =>
      ({
        ...item,
        type: PropertyTypeEnum[item.type],
      } as IPlainObject as PropertyDto)
  );
};

export const convertBooleanToString = (value: boolean): BooleanString => {
  return value ? BooleanString.TRUE : BooleanString.FALSE;
};

export const isBoolean = (value: string | boolean | undefined): value is boolean => {
  return typeof value === 'boolean';
};

export const formatDataMessageFields = <TData extends IPlainObject>(
  data: TData[] | undefined,
  levelField: string,
  fieldType: string
): TData[] => {
  const newData = [...(data || [])];

  for (let i = 0; i < newData.length; i++) {
    if (newData[i]?.[fieldType] === SaveMessageFieldRequestFieldTypeEnum.INCLUDE) {
      const maxLevel = Number(newData[i]?.[levelField] || 1);
      let current = i + 1;

      while (current < newData.length) {
        if (maxLevel >= Number(newData[current]?.[levelField] || 1)) {
          break;
        }

        newData[i] = { ...newData[i], isReadOnly: true };
        current++;
      }

      i = current;
    }
  }

  return newData;
};
