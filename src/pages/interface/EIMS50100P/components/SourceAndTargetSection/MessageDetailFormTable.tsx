import { ReactNode, useMemo, useState } from 'react';
import { Path, useFieldArray, useFormContext, UseFormReturn } from 'react-hook-form';

import { Box } from '@mui/material';

import CommonMessageTableForm from '@/components/organisms/commonMessageTableForm';
import { TMessageFieldDto } from '@/components/organisms/commonMessageTableForm/type';
import { useTableFormAction } from '@/components/organisms/table/tableForm/hook/useTableFormAction';

import { MessageTypeFieldDto } from '@/apis/generated/data-contracts';
import { initMessageFieldValue } from '@/pages/interface/EIMS50100P/constant';
import { InterfaceModel, TMessagePath, triggerModel, TSystemPath } from '@/pages/interface/EIMS50100P/type';
import { MessageFieldTypeOptions } from '@/pages/message/EIMS40100P/const';

const MessageDetailFormTable = ({
  tableUseForm,
  extendedProperties,
  tableTitle = '메시지 상세 정보',
  messagePath,
  systemPath,
}: {
  tableUseForm: UseFormReturn<InterfaceModel>;
  extendedProperties: MessageTypeFieldDto[];
  tableTitle?: ReactNode;
  messagePath: TMessagePath;
  systemPath: TSystemPath;
}) => {
  const [selectedSearchValue, setSelectedSearchValue] = useState<TMessageFieldDto[]>([]);
  const triggerControlForm = useFormContext<triggerModel>();

  const onChangeSelectedSearchValue = (data: TMessageFieldDto[]) => {
    setSelectedSearchValue(data);
  };

  const [selectedIncludedMessageFields, setSelectedIncludedMessageFields] = useState<{
    messageFieldData: TMessageFieldDto[];
    index: number;
    includeInfo: {
      resourceId?: number;
      messageId?: string;
      name?: string;
    };
    key: string;
  }>({ messageFieldData: [], index: 0, key: '', includeInfo: {} });

  const onChangeSelectedInlcudedMessageFields = (data: {
    messageFieldData: TMessageFieldDto[];
    index: number;
    includeInfo: {
      resourceId?: number;
      messageId?: string;
      name?: string;
    };
  }) => {
    setSelectedIncludedMessageFields({ ...data, key: new Date().toISOString() });
  };

  const useFieldMethod = useFieldArray<InterfaceModel>({
    control: tableUseForm.control,
    name: `${systemPath}.${messagePath}.messageFields`,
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
    fieldArrayControlPath: `${systemPath}.${messagePath}.messageFields`,
    selectedIncludedMessageFields,
    triggerMetaCheck: () => {
      triggerControlForm.setValue(`metaCheck.${systemPath}.${messagePath}`, new Date().toISOString());
    },
  });

  const [messageType, businessSystemCode] = tableUseForm.watch([
    `${systemPath}.${messagePath}.messageType`,
    `${systemPath}.code`,
  ] as Path<InterfaceModel>[]);

  return (
    <Box sx={{ marginTop: 5 }}>
      <CommonMessageTableForm
        key={`${systemPath}.${messagePath}.messageFieldTable`}
        extendedProperties={extendedProperties} // extends column by properties field
        useTableAction={useTableAction} // hook tableFormAction
        tableTitle={tableTitle} // the title in the top-left
        tableUseForm={tableUseForm} // useForm
        tableName={`${systemPath}.${messagePath}`} // table name
        hasMessageLookupButton // is show history button (table Action)
        maxHeight={400} // maxHeight of table
        onChangeSelectedSearchValue={onChangeSelectedSearchValue} // on change append data by modal
        isUseIncludeType // do the fieldType hav INCLUDE option
        fieldTypeOption={MessageFieldTypeOptions}
        fieldArrayControlPath={`${systemPath}.${messagePath}.messageFields`}
        onChangeSelectedInlcudedMessageFields={onChangeSelectedInlcudedMessageFields}
        businessSystemCode={businessSystemCode as string}
        messageType={messageType as string}
        isClickedMetaCheck={!!triggerControlForm.getValues(`metaCheck.${systemPath}.${messagePath}`)}
      />
    </Box>
  );
};

export default MessageDetailFormTable;
