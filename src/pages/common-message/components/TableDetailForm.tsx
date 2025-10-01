import { useState } from 'react';
import { useFieldArray, UseFormReturn } from 'react-hook-form';

import CommonMessageTableForm from '@/components/organisms/commonMessageTableForm';
import { TMessageFieldDto, TMessageFieldTableDto } from '@/components/organisms/commonMessageTableForm/type';
import { useTableFormAction } from '@/components/organisms/table/tableForm/hook/useTableFormAction';

import { MessageTypeFieldDto } from '@/apis/generated/data-contracts';
import { initMessageFieldValue, MessageFieldTypeOptions } from '@/pages/message/EIMS40100P/const';

import { StyledPageContentSection } from '@/styled/components';

const TableCommonMessageForm = ({
  tableUseForm,
  extendedProperties,
}: {
  tableUseForm: UseFormReturn<TMessageFieldTableDto>;
  extendedProperties: MessageTypeFieldDto[];
}) => {
  const [selectedSearchValue, setSelectedSearchValue] = useState<TMessageFieldDto[]>([]);

  const onChangeSelectedSearchValue = (data: TMessageFieldDto[]) => {
    setSelectedSearchValue(data);
  };

  const { control } = tableUseForm;

  const useFieldMethod = useFieldArray<TMessageFieldTableDto>({
    control,
    name: 'formData',
  });

  const useTableAction = useTableFormAction({
    fieldType: 'fieldType', // this is field name of cell dropdown with type include/group/string/...
    initValue: initMessageFieldValue, // create default data
    useFieldMethod, // useFieldArray of this table
    tableUseForm, // useForm of this table
    levelFieldName: 'level', // the name of field is considered the depth of tree
    selectedAppendList: selectedSearchValue,
  });

  return (
    <StyledPageContentSection marginTop>
      <CommonMessageTableForm
        extendedProperties={extendedProperties}
        useTableAction={useTableAction}
        tableTitle="메시지 상세 정보"
        tableUseForm={tableUseForm}
        tableName="CommonMessageTable"
        maxHeight={400}
        onChangeSelectedSearchValue={onChangeSelectedSearchValue}
        isUseIncludeType
        fieldTypeOption={MessageFieldTypeOptions}
      />
    </StyledPageContentSection>
  );
};

export default TableCommonMessageForm;
