import { ReactNode, useMemo, useState } from 'react';
import { useFieldArray, UseFormReturn } from 'react-hook-form';

import { Box } from '@mui/material';

import CommonMessageTableForm from '@/components/organisms/commonMessageTableForm';
import { TMessageFieldDto, TMessageFieldTableDto } from '@/components/organisms/commonMessageTableForm/type';
import { useTableFormAction } from '@/components/organisms/table/tableForm/hook/useTableFormAction';

import { MessageTypeFieldDto } from '@/apis/generated/data-contracts';
import { initMessageFieldValue, MessageFieldTypeOptions } from '@/pages/message/EIMS40100P/const';

const MessageDetailFormTable = ({
  tableUseForm,
  extendedProperties,
  tableTitle = '메시지 상세 정보',
  businessSystemCode,
  messageType,
}: {
  tableUseForm: UseFormReturn<TMessageFieldTableDto>;
  extendedProperties: MessageTypeFieldDto[];
  tableTitle?: ReactNode;
  businessSystemCode?: string;
  messageType?: string;
}) => {
  const [selectedSearchValue, setSelectedSearchValue] = useState<TMessageFieldDto[]>([]);

  const onChangeSelectedSearchValue = (data: TMessageFieldDto[]) => {
    setSelectedSearchValue(data);
  };

  const { control } = tableUseForm;

  const useFieldMethod = useFieldArray<{ formData: TMessageFieldDto[] }>({
    control,
    name: 'formData',
  });

  const formattedInitMessageFieldValue = useMemo(() => {
    const temp = extendedProperties?.reduce((acc, cur) => {
      if (cur?.code) {
        acc[cur?.code] = cur?.defaultValue || '';
      }

      return acc;
    }, {});

    return { ...initMessageFieldValue, ...temp };
  }, [extendedProperties]);

  const useTableAction = useTableFormAction({
    fieldType: 'fieldType', // this is field name of cell dropdown with type include/group/string/...
    initValue: formattedInitMessageFieldValue, // create default data
    useFieldMethod, // useFieldArray of this table
    tableUseForm, // useForm of this table
    levelFieldName: 'level', // the name of field is considered the depth of tree
    selectedAppendList: selectedSearchValue, // append data by modal
  });

  return (
    <Box sx={{ marginTop: 5 }}>
      <CommonMessageTableForm
        extendedProperties={extendedProperties} // extends column by properties field
        useTableAction={useTableAction} // hook tableFormAction
        tableTitle={tableTitle} // the title in the top-left
        tableUseForm={tableUseForm} // useForm
        tableName="CommonMessageTable" // table name
        hasMessageLookupButton // is show history button (table Action)
        maxHeight={400} // maxHeight of table
        onChangeSelectedSearchValue={onChangeSelectedSearchValue} // on change append data by modal
        isUseIncludeType // do the fieldType hav INCLUDE option
        fieldTypeOption={MessageFieldTypeOptions}
        businessSystemCode={businessSystemCode}
        messageType={messageType}
      />
    </Box>
  );
};

export default MessageDetailFormTable;
