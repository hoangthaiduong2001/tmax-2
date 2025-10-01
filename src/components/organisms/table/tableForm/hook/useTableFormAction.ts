import { useEffect, useMemo, useState } from 'react';
import { ArrayPath, FieldArray, Path, PathValue } from 'react-hook-form';

import {
  TDataWithFieldTypeInclude,
  TUseTableFormActionProps,
  UseTableFormActionResponse,
} from '@/components/organisms/table/tableForm/hook/types';

import {
  MessageFieldMetaCheckRequestDto,
  MessageFieldMetaCheckResultWarningsEnum,
  SaveMessageFieldRequestFieldTypeEnum,
} from '@/apis/generated/data-contracts';
import { useGetMessageDetailByResourceId } from '@/apis/hooks/message.hooks';
import { useCheckMetaField, useFillMetaData } from '@/apis/hooks/meta.hooks';
import { Alert } from '@/utils/alert';
import { overrideDefaultValue } from '@/utils/helpers/format';

import { IPlainObject } from '@/types/common';

const defaultMetaFieldValue = {
  sequence: 0,
  physicalName: '',
  logicalName: '',
  fieldType: '',
  length: '',
  decimalSize: '',
  defaultValue: '',
};

export const useTableFormAction = <
  TRowData extends IPlainObject = IPlainObject,
  TTableUseForm extends IPlainObject = { formData: TRowData[] }
>({
  selectedAppendList = [],
  selectedIncludedMessageFields,
  isClearSelectOnChangeDataLength = false,
  fieldArrayControlPath = 'formData' as Path<TTableUseForm>,
  triggerMetaCheck,
  ...tableCollapseProps
}: TUseTableFormActionProps<TRowData, TTableUseForm>): UseTableFormActionResponse<TRowData, TTableUseForm> => {
  const {
    rootTreeLevel = 1,
    fieldType = '',
    levelFieldName,
    initValue,
    useFieldMethod,
    tableUseForm,
  } = (tableCollapseProps || {}) as Omit<TUseTableFormActionProps<TRowData, TTableUseForm>, 'selectedList'>;
  const { mutate: excuteGetMessageDetail, isLoading: isLoadingGetMessageDetail } = useGetMessageDetailByResourceId();

  const {
    getValues,
    control,
    setValue,
    formState: { errors },
  } = tableUseForm;

  const values = getValues(fieldArrayControlPath);

  const tableFormValues = useMemo(() => {
    return values;
  }, [values]);

  const { mutate: executeGetListMetaFieldByPhysicalNames, isLoading: isLoadingGetListMetaFieldByPhysicalNames } =
    useFillMetaData();

  const { mutate: executeCheckMetaField } = useCheckMetaField();

  const { append, remove, replace, update, fields: formFieldValue, insert } = useFieldMethod;

  const [selectedList, setSelectedList] = useState<number[]>([]);

  const onChangeSelectedData = (rowsIndex: number[]) => {
    setSelectedList(rowsIndex);
  };

  const getDistanceToNextParentOrSibling = (rowIndex: number): number => {
    let i = rowIndex + 1;

    while (
      i < tableFormValues.length &&
      tableFormValues[i][levelFieldName as string] > tableFormValues[rowIndex][levelFieldName as string]
    ) {
      i++;
    }
    return i - rowIndex;
  };

  const getSelectedBetweenIndex = (rowIndex: number, endIndex: number): number[] => {
    if (!levelFieldName) {
      return [0, 0];
    }

    const isInfinityLoop = true;
    let currentLevelEndIndex = tableFormValues[endIndex]?.[levelFieldName] ?? 1;

    while (isInfinityLoop) {
      const isEndIndexOutOfTable = endIndex >= tableFormValues.length;
      const isRowWithRootLevel = !isEndIndexOutOfTable && tableFormValues[endIndex][levelFieldName] === 1;
      const isAlreadySelected = selectedList.includes(endIndex);
      if (isEndIndexOutOfTable || isRowWithRootLevel || !isAlreadySelected) {
        break;
      }

      endIndex += getDistanceToNextParentOrSibling(endIndex);
      if (endIndex >= tableFormValues.length) {
        currentLevelEndIndex = 1;
      } else {
        currentLevelEndIndex = tableFormValues[endIndex][levelFieldName];
      }
    }
    let currentIndex = rowIndex;
    let startIndex = rowIndex;

    while (isInfinityLoop) {
      const currentIndexLevel = tableFormValues[currentIndex][levelFieldName];
      const startIndexLevel = tableFormValues[startIndex][levelFieldName];

      if (currentIndexLevel === 1 || currentIndexLevel === currentLevelEndIndex) {
        startIndex = currentIndex;
        break;
      }

      if (
        currentIndex !== startIndex &&
        currentIndexLevel === startIndexLevel &&
        !selectedList.includes(currentIndex)
      ) {
        break;
      }

      if (currentIndexLevel === startIndexLevel || currentIndexLevel === startIndexLevel - 1) {
        startIndex = currentIndex;
      }

      currentIndex--;
    }

    return [startIndex, endIndex];
  };

  const isConsecutiveList = (selectedList: number[], levelFieldName?: string): boolean => {
    for (let i = 1; i < selectedList.length; i++) {
      if (
        selectedList[i] !== selectedList[i - 1] + 1 ||
        (levelFieldName &&
          formFieldValue[selectedList[i]][levelFieldName] < formFieldValue[selectedList[0]][levelFieldName])
      ) {
        return false;
      }
    }
    return true;
  };

  const handleCheckAll = (checked: boolean) => {
    const tableFormValue: TRowData[] = getValues(fieldArrayControlPath);
    const selectedRows = checked ? Array.from(Array(tableFormValue.length).keys()) : [];
    onChangeSelectedData(selectedRows);
  };

  const handleCheckRow = ({ rowIndex = 0, checked }: { rowIndex?: number; checked: boolean }) => {
    let selectedRowsTemp: number[] = [];

    if (checked) {
      if (levelFieldName) {
        const distance = getDistanceToNextParentOrSibling(rowIndex);
        const nextParentOrSiblingIndex = rowIndex + distance;
        const [selectedStartIndex, selectedEndIndex] = getSelectedBetweenIndex(rowIndex, nextParentOrSiblingIndex);

        const selectedIdx = [];
        for (let i = selectedStartIndex; i < selectedEndIndex; i++) {
          selectedIdx.push(i);
        }

        selectedRowsTemp = [...new Set([...selectedList, ...selectedIdx])];
      } else {
        selectedRowsTemp = [...selectedList, rowIndex];
      }
    } else {
      const index = selectedList.findIndex((x) => x === rowIndex);
      const rowIdxRemove = [rowIndex];
      selectedRowsTemp = selectedList.filter((item) => item !== rowIndex);
      let indexTemp = index - 1;
      let prevIndexValue = rowIndex;

      if (levelFieldName) {
        while (indexTemp >= 0 && tableFormValues[selectedList[indexTemp]][levelFieldName] >= 1) {
          const isPreviousSelectedIdxConsecutive = selectedList[indexTemp] !== selectedList[indexTemp + 1] - 1;
          if (isPreviousSelectedIdxConsecutive) {
            break;
          } else {
            if (
              tableFormValues[selectedList[indexTemp]][levelFieldName] ===
              tableFormValues[prevIndexValue][levelFieldName] - 1
            ) {
              prevIndexValue = selectedList[indexTemp];
              rowIdxRemove.push(prevIndexValue);
            }
            indexTemp--;
          }
        }

        indexTemp = rowIndex + 1;

        if (fieldType && tableFormValues[rowIndex]?.[fieldType] === SaveMessageFieldRequestFieldTypeEnum.INCLUDE) {
          while (indexTemp < tableFormValues.length) {
            if (tableFormValues[indexTemp]?.[levelFieldName] <= tableFormValues[rowIndex]?.[levelFieldName]) {
              break;
            }
            if (!rowIdxRemove.includes(indexTemp)) {
              rowIdxRemove.push(indexTemp);
            }

            indexTemp++;
          }
        }
      }
      selectedRowsTemp = selectedList.filter((rowIdx) => !rowIdxRemove.includes(rowIdx));
    }
    onChangeSelectedData(selectedRowsTemp.sort((a, b) => a - b));
  };

  const handleCreate = () => {
    const tableFormValue: TRowData[] = getValues(fieldArrayControlPath);

    const valueInsert = {
      ...initValue,
      sequence: formFieldValue.length,
      ...(levelFieldName ? { [levelFieldName]: rootTreeLevel } : {}),
    };

    if (tableFormValue.length >= 500) {
      Alert('You have reached the maximum number of rows (500)', 'Warning');
      return;
    }

    if (!selectedList.length) {
      append(valueInsert as FieldArray<TTableUseForm, ArrayPath<TTableUseForm>>);
    } else {
      const insertIndex = selectedList[selectedList.length - 1] + 1;

      if (levelFieldName) {
        const isConsecutive = isConsecutiveList(selectedList, levelFieldName);
        if (!isConsecutive) {
          Alert('Must select consecutive fields and include the top level', 'Warning');
          return;
        }
        valueInsert[levelFieldName] = formFieldValue[selectedList[0]][levelFieldName];
      }

      insert(insertIndex, valueInsert as FieldArray<TTableUseForm, ArrayPath<TTableUseForm>>);
    }
  };

  const handleDelete = () => {
    if (!selectedList.length) {
      return;
    }
    remove(selectedList);
    onChangeSelectedData([]);
  };

  const handleUpLevel = () => {
    if (!levelFieldName) {
      return;
    }

    if (selectedList[0] === 0) {
      Alert('The first row cannot up level', 'Warning');
      return;
    }

    const isConsecutive = isConsecutiveList(selectedList);
    if (!isConsecutive) {
      Alert('Must select consecutive fields and include the top level', 'Warning');
      return;
    }

    if (tableFormValues[selectedList[0]][levelFieldName] === tableFormValues[selectedList[0] - 1][levelFieldName] + 1) {
      Alert('The first child cannot up level', 'Warning');
      return;
    }

    let prevIndex = selectedList[0] - 1;
    while (tableFormValues[prevIndex][levelFieldName] > tableFormValues[selectedList[0]][levelFieldName]) {
      prevIndex--;
    }

    if (![SaveMessageFieldRequestFieldTypeEnum.GROUP].includes(tableFormValues[prevIndex]?.[fieldType])) {
      Alert('Parent row is invalid', 'Warning');
      return;
    }

    for (let i = 1; i < selectedList.length; i++) {
      if (tableFormValues[selectedList[i]][levelFieldName] !== tableFormValues[selectedList[i - 1]][levelFieldName]) {
        Alert('The selected fields must be at the same level', 'Warning');
        return;
      }
    }

    for (let i = 0; i < selectedList.length; i++) {
      update(selectedList[i], {
        ...tableFormValues[selectedList[i]],
        [levelFieldName]: tableFormValues[selectedList[i]][levelFieldName] + 1,
      });
    }

    onChangeSelectedData([]);
  };

  const handleDownLevel = () => {
    if (!levelFieldName) {
      return;
    }

    let tableFormValueTemp = [...tableFormValues];

    for (let i = selectedList[0]; i <= selectedList[selectedList.length - 1]; i++) {
      if (tableFormValues[i][levelFieldName] !== tableFormValues[selectedList[0]][levelFieldName]) {
        Alert('The selected fields must be at the same parent and level', 'Warning');
        return;
      } else if (tableFormValues[i][levelFieldName] === rootTreeLevel) {
        Alert(`Field have the level ${rootTreeLevel} cannot down level`, 'Warning');
        return;
      }
    }

    let nextIndex = selectedList[setSelectedList.length - 1];
    while (
      nextIndex < tableFormValueTemp.length &&
      tableFormValueTemp[nextIndex][levelFieldName] >= tableFormValueTemp[selectedList[0]][levelFieldName]
    ) {
      nextIndex++;
    }

    let values: TTableUseForm[] = [],
      len = selectedList.length - 1;
    nextIndex -= selectedList.length;

    while (len >= 0) {
      tableFormValueTemp[selectedList[len]] = {
        ...tableFormValueTemp[selectedList[len]],
        [levelFieldName]: tableFormValueTemp[selectedList[len]][levelFieldName] - 1,
      };
      values = [...tableFormValueTemp.splice(selectedList[len], 1), ...values];
      len--;
    }

    tableFormValueTemp = [...tableFormValueTemp.slice(0, nextIndex), ...values, ...tableFormValueTemp.slice(nextIndex)];

    replace(tableFormValueTemp);
    onChangeSelectedData([]);
  };

  const handleIncreaseOrder = () => {
    if (!selectedList.length) {
      return;
    }

    const isConsecutive = isConsecutiveList(selectedList);

    const firstRowSelectedIdx = selectedList[0];

    if (!isConsecutive) {
      Alert('The selected fields must be consecutive fields', 'Warning');
      return;
    }

    if (firstRowSelectedIdx === 0) {
      Alert('Higher level row', 'Warning');
      return;
    }

    const tableFormValueTemp = [...tableFormValues];
    const previousRowIdx = selectedList[0] - 1;
    let swapIndex = previousRowIdx;

    if (levelFieldName) {
      const firstRowSelectedLevel = tableFormValues[selectedList[0]][levelFieldName];
      const rowAboveFirstRowSelectedLv = tableFormValues[selectedList[0] - 1][levelFieldName];
      if (firstRowSelectedLevel === rowAboveFirstRowSelectedLv + 1) {
        Alert('Higher level row', 'Warning');
        return;
      }

      for (let i = previousRowIdx; i >= 0; i--) {
        if (tableFormValueTemp[i][levelFieldName] <= firstRowSelectedLevel) {
          swapIndex = i;
          break;
        }
      }
    }
    const selectedRows = tableFormValueTemp.splice(firstRowSelectedIdx, selectedList.length);
    tableFormValueTemp.splice(swapIndex, 0, ...selectedRows);

    replace(tableFormValueTemp);
    onChangeSelectedData([]);
  };

  const handleDecreaseOrder = () => {
    if (!selectedList.length) {
      return;
    }

    const isConsecutive = isConsecutiveList(selectedList);

    if (!isConsecutive) {
      Alert('The selected fields must be consecutive fields', 'Warning');
      return;
    }

    if (selectedList[selectedList.length - 1] === tableFormValues.length - 1) {
      Alert('Lower level row', 'Warning');
      return;
    }

    const tableFormValueTemp = [...tableFormValues];
    const firstRowSelectedIdx = selectedList[0];
    const lastRowSelectedIdx = selectedList[selectedList.length - 1];
    let swapIndex = lastRowSelectedIdx + 1;

    if (levelFieldName) {
      const maxLevel = tableFormValues[selectedList[0]][levelFieldName];
      for (let i = lastRowSelectedIdx + 1; i < tableFormValueTemp.length; i++) {
        if (tableFormValues[i][levelFieldName] < maxLevel) {
          Alert('Lower level row', 'Warning');
          return;
        }
        if (swapIndex !== i && tableFormValues[i][levelFieldName] === maxLevel) {
          break;
        }
        swapIndex = i;
      }
    }

    const selectedRows = tableFormValueTemp.slice(firstRowSelectedIdx, selectedList.length + firstRowSelectedIdx);
    tableFormValueTemp.splice(swapIndex + 1, 0, ...selectedRows);
    tableFormValueTemp.splice(firstRowSelectedIdx, selectedList.length);

    replace(tableFormValueTemp);
    onChangeSelectedData([]);
  };

  const handleAutoFillByPhysicalNames = () => {
    const tableFormValue: TRowData[] = [...getValues(fieldArrayControlPath)];
    if (!isLoadingGetListMetaFieldByPhysicalNames && tableFormValue.length && fieldType) {
      const physicalNameList = tableFormValue.reduce((acc, currentRowData) => {
        if (currentRowData?.['physicalName'] && !currentRowData?.isReadOnly) {
          acc.push(currentRowData['physicalName'] as string);
        }
        return acc;
      }, [] as string[]);

      executeGetListMetaFieldByPhysicalNames(physicalNameList, {
        onSuccess: (response) => {
          let isNotModify = true;

          if (response.length) {
            tableFormValue.map((rowData, index) => {
              const dataIndex = response.findIndex(
                (metaData) =>
                  metaData.physicalName === rowData.physicalName &&
                  !rowData?.isReadOnly &&
                  !(
                    levelFieldName &&
                    [SaveMessageFieldRequestFieldTypeEnum.GROUP, SaveMessageFieldRequestFieldTypeEnum.INCLUDE].includes(
                      rowData?.[fieldType]
                    ) &&
                    rowData?.[levelFieldName] < tableFormValue?.[index + 1]?.[levelFieldName]
                  )
              );

              if (dataIndex !== -1) {
                tableFormValue[index] = {
                  ...initValue,
                  ...response[dataIndex],
                  ...(levelFieldName ? { level: Number(rowData?.[levelFieldName] || 1) } : {}),
                } as unknown as TRowData;
                isNotModify = false;
              }
            });
          }

          if (isNotModify) {
            Alert('메타에 등록되지 않은 필드 입니다', 'Severe');
            return;
          }

          replace(tableFormValue as FieldArray<TTableUseForm, ArrayPath<TTableUseForm>>[]);
        },
        onError: (error) => {
          Alert(error.message || 'Something went wrong', 'Severe');
        },
      });
    }
  };

  const handleCheckMetaField = () => {
    const tableFormValue: TRowData[] = getValues(fieldArrayControlPath);
    let startSequence = 0;
    const newSequence = tableFormValue.reduce(
      (acc, item, index) => {
        if (!item?.['isReadOnly']) {
          const newMetaData = overrideDefaultValue(defaultMetaFieldValue, { ...item, sequence: startSequence }, [
            'mask',
            'logicalName',
            'length',
            'decimalSize',
            'defaultValue',
          ]);

          acc.data.push(newMetaData as MessageFieldMetaCheckRequestDto);
          acc.serverSequence[index] = startSequence;
          startSequence++;
        }

        return acc;
      },
      { data: [], serverSequence: {} } as TDataWithFieldTypeInclude
    );

    const { data: newObjectData, serverSequence } = newSequence;

    executeCheckMetaField(newObjectData, {
      onSuccess: (data) => {
        if (!data.length) {
          return;
        }

        const notMatchList = [];

        for (let i = 0; i < tableFormValue.length; i++) {
          if (serverSequence?.[i] !== undefined) {
            const sequence = data[serverSequence?.[i]]?.sequence;
            const errors = data[serverSequence?.[i]]?.['errors'];
            const warnings = data[serverSequence?.[i]]?.['warnings'];

            const isValidMetaField =
              (errors?.length === 0 &&
                !warnings?.[0]?.includes(MessageFieldMetaCheckResultWarningsEnum.META_NOT_FOUND)) ||
              tableFormValue[i]?.isReadOnly;

            setValue(
              `${fieldArrayControlPath}.${i}.metaCheck` as Path<TTableUseForm>,
              (isValidMetaField ? 'Y' : 'N') as PathValue<TTableUseForm, Path<TTableUseForm>>
            );

            if (errors?.length) {
              notMatchList.push(sequence);
            }

            continue;
          }

          setValue(
            `${fieldArrayControlPath}.${i}.metaCheck` as Path<TTableUseForm>,
            'Y' as PathValue<TTableUseForm, Path<TTableUseForm>>
          );
        }

        triggerMetaCheck?.();

        if (notMatchList.length) {
          Alert(`$행 no.${notMatchList.join(',')} 타입을 확인해주세요.`, 'Severe');
          return;
        }
      },
      onError: (error) => {
        Alert(error.message || 'Something went wrong', 'Severe');
      },
    });
  };

  const handleOpenIncludeCollapse = (rowIndex: number, levelFieldName: string) => {
    const tableFormValue: TRowData[] = [...getValues(fieldArrayControlPath)];

    const currentRowLevel = +tableFormValue[rowIndex]?.[levelFieldName];
    const nextRowLevel = +tableFormValue[rowIndex + 1]?.[levelFieldName];

    if (
      (!nextRowLevel || (nextRowLevel && nextRowLevel <= currentRowLevel)) &&
      tableFormValue[rowIndex]?.include &&
      tableFormValue[rowIndex]?.include?.resourceId &&
      !isLoadingGetMessageDetail
    ) {
      excuteGetMessageDetail(tableFormValue[rowIndex]?.include?.resourceId, {
        onSuccess: (data) => {
          const newData = (data?.messageFields || [])?.map((item) => ({
            ...item,
            level: currentRowLevel + Number(item?.level || 1),
            isReadOnly: true,
          }));

          tableFormValue.splice(Number(rowIndex) + 1, 0, ...(newData as unknown as TRowData[]));

          replace(tableFormValue as FieldArray<TTableUseForm, ArrayPath<TTableUseForm>>[]);
        },
      });
    }

    return isLoadingGetMessageDetail;
  };

  useEffect(() => {
    if (isClearSelectOnChangeDataLength) {
      setSelectedList([]);
    }
  }, [formFieldValue.length]);

  useEffect(() => {
    if (selectedAppendList.length) {
      append(selectedAppendList as FieldArray<TTableUseForm, ArrayPath<TTableUseForm>>[]);
    }
  }, [selectedAppendList]);

  useEffect(() => {
    const { messageFieldData, index = 0, includeInfo } = selectedIncludedMessageFields || {};

    if (messageFieldData?.length) {
      const tableFormValueTemp = [...getValues(fieldArrayControlPath)];

      const currentLevel = Number(tableFormValueTemp?.[index]?.level || 1);

      const newData = messageFieldData.map((item) => ({
        ...item,
        level: currentLevel + Number(item?.level || 1),
        isReadOnly: true,
      }));

      tableFormValueTemp.splice(Number(index) + 1, 0, ...newData);

      setSelectedList([]);

      tableFormValueTemp[index] = { ...tableFormValueTemp[index], include: includeInfo };
      replace(tableFormValueTemp as FieldArray<TTableUseForm, ArrayPath<TTableUseForm>>[]);
    }
  }, [selectedIncludedMessageFields]);

  return {
    action: {
      handleCreate,
      handleDelete,
      handleUpLevel,
      handleDownLevel,
      handleIncreaseOrder,
      handleDecreaseOrder,
      handleCheckMetaField,
      handleAutoFillByPhysicalNames,
      handleOpenIncludeCollapse,
    },
    useTableProps: {
      rowData: formFieldValue as TRowData[],
      selectedList,
      handleCheckAll,
      handleCheckRow,
      levelFieldName,
      rootLevel: rootTreeLevel,
      formErrors: errors,
      control,
      getValues,
      setValue,
    },
  };
};

export const checkIsAllGroupRowHasChild = <TTableUseForm extends IPlainObject>(
  data: TTableUseForm[],
  levelFieldName: string,
  fieldType: string,
  isUseAlertDefault?: boolean
) => {
  const inValidList: number[] = [];

  const dataLength = data.length;

  if (dataLength) {
    for (let i = 0; i < dataLength; i++) {
      if (
        levelFieldName &&
        (data[i][fieldType] === SaveMessageFieldRequestFieldTypeEnum.GROUP ||
          data[i][fieldType] === SaveMessageFieldRequestFieldTypeEnum.INCLUDE) &&
        (i + 1 >= dataLength || data[i + 1][levelFieldName] <= data[i][levelFieldName])
      ) {
        inValidList.push(i);
      }
    }
  }

  if (inValidList.length) {
    if (isUseAlertDefault) {
      Alert(`Group type must have at least one child. Please check row: ${inValidList.join(', ')}`, 'Severe');
    }

    return inValidList;
  }

  return [];
};
