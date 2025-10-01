import { useRef, useState } from 'react';
import { useFieldArray, useFormContext } from 'react-hook-form';

import { Add, ArrowDownward, ArrowUpward, Remove } from '@mui/icons-material';
import { Button, Stack, Typography } from '@mui/material';

import ConfirmModal from '@/components/organisms/modals/ConfirmModal';
import SearchMetaDataModal from '@/components/organisms/modals/EIMS30101M';
import ImportExcelModal from '@/components/organisms/modals/EIMS30102M';
import PreviousMessageInquiryModal from '@/components/organisms/modals/EIMS30106M';
import TableForm from '@/components/organisms/table/tableForm';
import { useTableFormAction } from '@/components/organisms/table/tableForm/hook/useTableFormAction';
import TableActionsPanel from '@/components/organisms/table/tableView/layout/TableActionsPanel';

import { MessageDetailDto } from '@/apis/generated/data-contracts';
import { HistoryIcon, ImportIcon, PaintIcon, SearchIcon } from '@/assets/icons';
import { columnFormOptions, initMessageFieldValue } from '@/pages/interface/EIMS50100P-New/constant';
import { InterfaceModel, TMessagePath, TSystemPath } from '@/pages/interface/EIMS50100P-New/type';

import { IDialogBaseRef, IPlainObject } from '@/types/common';
import { IActionConfig } from '@/types/tableReducer';

const SystemMessageTableForm = ({
  messagePath,
  systemPath,
}: {
  messagePath: TMessagePath;
  systemPath: TSystemPath;
}) => {
  const controlForm = useFormContext<InterfaceModel>();
  // const navigate = useNavigate();
  // const { watch } = controlForm;

  const importExcelModalRef = useRef<IDialogBaseRef>(null);
  const searchMetaDataModalRef = useRef<IDialogBaseRef>(null);
  const confirmDeleteMetaModalRef = useRef<IDialogBaseRef>(null);
  const previousMessageInquiryModalRef = useRef<IDialogBaseRef>(null);

  const [appendList, setAppendList] = useState<IPlainObject[]>([]);

  const handleOpenImportExcelModal = () => {
    importExcelModalRef.current?.show();
  };

  const handleOpenPreviousMessageInquiryModal = () => {
    previousMessageInquiryModalRef.current?.show();
  };

  const handleOpenSearchMetaDataModal = () => {
    searchMetaDataModalRef.current?.show();
  };

  const handleGetSelectedRow = (data: IPlainObject[]) => {
    const newData = data.map((item) => {
      const {
        length = '',
        fieldType = '',
        decimalSize = '',
        logicalName = '',
        physicalName = '',
        defaultValue = '',
      } = item;

      return {
        length,
        level: 1,
        fieldType,
        sequence: 0,
        logicalName,
        decimalSize,
        defaultValue,
        physicalName,
      };
    });
    setAppendList(newData);
  };

  const handleChangeSelectedPreviousMessage = (data?: MessageDetailDto) => {
    const { messageFields } = data || {};

    const newData = messageFields?.map((messageData) => {
      const {
        level = 1,
        physicalName = '',
        logicalName = '',
        fieldType = '',
        length = '',
        decimalSize = '',
        defaultValue = '',
      } = messageData;

      return {
        level,
        physicalName,
        logicalName,
        fieldType,
        length,
        decimalSize,
        defaultValue,
      };
    });

    setAppendList(newData as IPlainObject[]);
  };

  const useFieldMethod = useFieldArray<InterfaceModel>({
    control: controlForm.control,
    name: `${systemPath}.${messagePath}.messageFields`,
  });

  // const system = watch(`${systemPath}.${messagePath}`);

  // const { useTopMessage, useCommonMessage, resourceId, messageType } = system || {};

  // const { data: detailCommonHeaderMessageData } = useGetMessageByResourceId({
  //   resourceId: resourceId || 0,
  //   onError: (error) => {
  //     Alert(error?.message || 'Something went wrong!', 'Warning');

  //     navigate(paths.basicInformation.commonHeaderMessage.index, {
  //       replace: true,
  //     });
  //   },
  // });

  // const { messageFields } = detailCommonHeaderMessageData || {};

  /// WARNING CODE tab change => clear data need to move root page later
  // useEffect(() => {
  //   if (resourceId) {
  //     const newMessageData =
  //       messageFields?.map((data) => {
  //         const {
  //           encryption,
  //           mask,
  //           arraySize = '',
  //           decimalSize = '',
  //           defaultValue = '',
  //           length = '',
  //           logicalName = '',
  //           physicalName = '',
  //           fieldType = '',
  //         } = data;

  //         return {
  //           ...data,
  //           encryption: encryption !== undefined ? encryption.toString() : '',
  //           mask: mask !== undefined ? mask.toString() : '',
  //           arraySize,
  //           decimalSize,
  //           defaultValue,
  //           length,
  //           logicalName,
  //           fieldType,
  //           physicalName,
  //           repeatType: formatRepeatType(arraySize),
  //           metaCheck: '',
  //         } as MessageFieldModel;
  //       }) || [];

  //     useFieldMethod.replace(newMessageData);
  //   }
  // }, [JSON.stringify(messageFields)]);

  const {
    action: {
      handleCreate,
      handleDelete,
      handleUpLevel,
      handleDownLevel,
      handleIncreaseOrder,
      handleDecreaseOrder,
      handleCheckMetaField,
      handleAutoFillByPhysicalNames,
    },
    useTableProps,
  } = useTableFormAction({
    fieldType: 'fieldType', // this is field name of cell dropdown with type include/group/string/...
    initValue: initMessageFieldValue, // create default data
    useFieldMethod: useFieldMethod, // useFieldArray of this table
    tableUseForm: controlForm, // useForm of this table
    levelFieldName: 'level', // the name of field is considered the depth of tree
    selectedAppendList: appendList,
    fieldArrayControlPath: `${systemPath}.${messagePath}.messageFields`,
  });

  const actionConfig: IActionConfig = {
    primaryActions: [
      {
        type: 'button',
        renderAs: () => (
          <Button
            variant="contained"
            size="small"
            color="secondary"
            startIcon={<Add />}
            onClick={handleCreate}
          >
            추가
          </Button>
        ),
      },
      {
        type: 'button',
        useDivider: true,
        renderAs: () => (
          <Button
            variant="contained"
            size="small"
            color="secondary"
            startIcon={<Remove />}
            onClick={() => confirmDeleteMetaModalRef.current?.show(handleDelete)}
          >
            삭제
          </Button>
        ),
      },
      {
        type: 'button',
        renderAs: () => (
          <Button
            variant="contained"
            size="small"
            color="secondary"
            startIcon={<ArrowUpward />}
            onClick={handleIncreaseOrder}
          >
            위로
          </Button>
        ),
      },
      {
        useDivider: true,
        type: 'button',
        renderAs: () => (
          <Button
            variant="contained"
            size="small"
            color="secondary"
            startIcon={<ArrowDownward />}
            onClick={handleDecreaseOrder}
          >
            아래로
          </Button>
        ),
      },
      {
        type: 'button',
        renderAs: () => (
          <Button
            variant="contained"
            size="small"
            color="secondary"
            startIcon={<Add />}
            onClick={handleUpLevel}
          >
            Lv
          </Button>
        ),
      },
      {
        type: 'button',
        renderAs: () => (
          <Button
            variant="contained"
            size="small"
            color="secondary"
            startIcon={<Remove />}
            onClick={handleDownLevel}
          >
            Lv
          </Button>
        ),
      },
    ],
    advanceActions: [
      {
        useDivider: true,
        type: 'button',
        renderAs: () => (
          <Button
            variant="contained"
            size="small"
            color="secondary"
            startIcon={<PaintIcon />}
            onClick={handleAutoFillByPhysicalNames}
          >
            메타채우기
          </Button>
        ),
      },
      {
        type: 'button',
        renderAs: () => (
          <Button
            variant="contained"
            size="small"
            color="secondary"
            startIcon={<ImportIcon />}
            onClick={handleOpenImportExcelModal}
          >
            액셀로등록하기
          </Button>
        ),
      },
      {
        type: 'button',
        renderAs: () => (
          <Button
            variant="contained"
            size="small"
            color="secondary"
            startIcon={<HistoryIcon />}
            onClick={handleOpenPreviousMessageInquiryModal}
          >
            이전메세지조회
          </Button>
        ),
      },
      {
        type: 'button',
        renderAs: () => (
          <Button
            variant="contained"
            size="small"
            color="secondary"
            startIcon={<SearchIcon />}
            onClick={handleOpenSearchMetaDataModal}
          >
            메타검색
          </Button>
        ),
      },
    ],
  };

  return (
    <>
      <Stack
        justifyContent="space-between"
        alignItems="center"
        marginTop={5}
        marginBottom={6}
      >
        <Typography
          variant="sectionTitle"
          display="flex"
        >
          메시지 상세 정보
          <Typography
            variant="body1"
            color="primary"
            fontWeight={(theme) => theme.typography.fontWeightBold}
          >
            &nbsp;*
          </Typography>
        </Typography>

        <Button
          variant="outlined"
          onClick={handleCheckMetaField}
        >
          메타 체크하기
        </Button>
      </Stack>

      <TableActionsPanel actionConfig={actionConfig} />

      <TableForm
        columnOptions={columnFormOptions}
        hasSelectRows
        tableName="MessageDetailFormTable"
        useTableProps={useTableProps}
        showOrderNumber
        fieldArrayControlName={`${systemPath}.${messagePath}.messageFields`}
      />

      <ConfirmModal
        size="xs"
        title="확인하다"
        ref={confirmDeleteMetaModalRef}
      >
        선택한 행을 삭제하시겠습니까?
      </ConfirmModal>

      <ImportExcelModal
        modalRef={importExcelModalRef}
        onSubmit={(data) => console.log(data)}
      />

      <PreviousMessageInquiryModal
        modalRef={previousMessageInquiryModalRef}
        handleSubmit={handleChangeSelectedPreviousMessage}
      />
      <SearchMetaDataModal
        modalRef={searchMetaDataModalRef}
        handleSetSelectedRow={handleGetSelectedRow}
      />
    </>
  );
};

export default SystemMessageTableForm;
