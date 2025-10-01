import { useMemo, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';

import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import { Add, ArrowDownward, ArrowUpward, Remove } from '@mui/icons-material';
import { Box, Button, Stack, Typography } from '@mui/material';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

import {
  maskingOptions,
  MessageDetailDataList,
  MessageDetailModel,
  repetitionTypeOptions,
  typeOptions,
} from '@/components/organisms/modals/const';
import SearchMetaDataModal from '@/components/organisms/modals/EIMS30101M';
import ImportExcelModal from '@/components/organisms/modals/EIMS30102M';
import PreviousMessageInquiryModal from '@/components/organisms/modals/EIMS30106M';
import TableForm from '@/components/organisms/table/tableForm';
import { ETableColumnTypes } from '@/components/organisms/table/tableForm/tablePartitions/TableRow';
import TableActionsPanel from '@/components/organisms/table/tableView/layout/TableActionsPanel';

import { HistoryIcon, ImportIcon, PaintIcon, SearchIcon } from '@/assets/icons';
import { CheckMetaDataWrapper } from '@/pages/interface/EIMS50100P/components/SourceAndTargetSection/styled';

import { IDialogBaseRef, IPlainObject } from '@/types/common';
import { TTableFormColumn } from '@/types/tableForm';
import { IActionConfig } from '@/types/tableReducer';

interface IMessageDetail {
  isViewDetail?: boolean;
}

const MessageDetail = ({ isViewDetail }: IMessageDetail) => {
  const importExcelModalRef = useRef<IDialogBaseRef>(null);
  const previousMessageInquiryModalRef = useRef<IDialogBaseRef>(null);
  const searchMetaDataModalRef = useRef<IDialogBaseRef>(null);
  const [selectedRows, setSelectedRows] = useState<IPlainObject[]>([]);

  const handleGetSelectedRow = (value: IPlainObject[]) => {
    setSelectedRows(value);
  };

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
            startIcon={<ArrowDownward />}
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
            startIcon={<ArrowUpward />}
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

  const columnFormOptions: TTableFormColumn<IPlainObject>[] = [
    {
      field: 'no',
      label: 'No',
      type: 'text',
      isSticky: true,
    },
    {
      field: 'lv',
      label: 'Lv',
      type: 'text',
      isSticky: true,
    },
    {
      field: 'physicalName',
      label: '물리명',
      type: isViewDetail ? 'text' : 'input',
      isSticky: true,
      headerHelperMessage: '물리명 에러',
    },
    {
      field: 'logicalName',
      label: '논리명',
      type: isViewDetail ? 'text' : 'input',
      isSticky: true,
    },
    {
      field: 'type',
      label: '타입',
      type: isViewDetail ? 'text' : 'dropdown',
      optionData: typeOptions,
      isSticky: true,
      defaultValue: 'include',
    },
    {
      field: 'length',
      label: '길이',
      type: isViewDetail ? 'text' : 'input',
      isSticky: true,
    },
    {
      field: 'decimal',
      label: '소수',
      type: isViewDetail ? 'text' : 'input',
      isSticky: true,
    },
    {
      field: 'default',
      label: '기본값',
      type: isViewDetail ? 'text' : 'input',
      isSticky: true,
    },
    {
      field: 'repetitionType',
      label: '반복타입',
      type: isViewDetail ? 'text' : 'dropdown',
      optionData: repetitionTypeOptions,
      defaultValue: 'variable',
    },
    {
      field: 'numberOfIterations',
      label: '반복횟수',
      type: isViewDetail ? 'text' : 'input',
    },
    {
      field: 'masking',
      label: '마스킹',
      type: isViewDetail ? 'text' : 'dropdown',
      optionData: maskingOptions,
      defaultValue: 'y',
    },
    {
      field: 'fieldEncryption',
      label: '필드암호화',
      type: isViewDetail ? 'text' : 'dropdown',
      optionData: maskingOptions,
      defaultValue: 'y',
    },
    {
      field: 'metaCheck',
      label: '메타체크',
      type: 'text',
    },
    {
      field: 'encode',
      label: 'Encode(JSO Data)',
      type: 'text',
    },
  ];

  const handleOpenImportExcelModal = () => {
    importExcelModalRef.current?.show();
  };

  const handleOpenPreviousMessageInquiryModal = () => {
    previousMessageInquiryModalRef.current?.show();
  };

  const handleOpenSearchMetaDataModal = () => {
    searchMetaDataModalRef.current?.show();
  };

  const formValue = useMemo((): {
    formData: any;
  } => {
    const newData: any = [...MessageDetailDataList];
    columnFormOptions.map((item) => {
      newData.map((row: any, index: any) => {
        let temp = { ...row };
        if (item.type === ETableColumnTypes.DROPDOWN && !temp[item.field]) {
          const { defaultValue, placeholderOption } = item;

          const value = defaultValue || placeholderOption?.value || '';
          temp = { ...row, ...{ [item.field]: value } };
        }

        if (item.type === ETableColumnTypes.INPUT && !temp[item.field]) {
          const { defaultValue = '' } = item;
          temp = { ...row, ...{ [item.field]: defaultValue } };
        }

        newData[index] = temp;
      });
    });

    return {
      formData: newData,
    };
  }, [MessageDetailDataList]);

  class TableModel {
    @ValidateNested({ each: true })
    @Type(() => MessageDetailModel)
    formData!: MessageDetailModel[];
  }

  const resolver = classValidatorResolver(TableModel);

  const {
    control,
    handleSubmit,
    formState: { errors },
    getValues,
    setValue,
  } = useForm<{ formData: TableModel[] }>({
    resolver,
    values: formValue,
    mode: 'onChange',
  });

  return (
    <Box maxWidth="99%">
      <Stack
        justifyContent="space-between"
        alignItems="center"
        marginTop="18px"
        marginBottom="22px"
      >
        <Box>
          <Stack>
            <Typography
              variant="sectionTitle"
              display="flex"
            >
              메시지 상세 정보
              {!isViewDetail && (
                <Typography
                  variant="body1"
                  color="primary"
                  fontWeight={(theme) => theme.typography.fontWeightBold}
                >
                  &nbsp;*
                </Typography>
              )}
            </Typography>
          </Stack>
        </Box>
        {!isViewDetail && (
          <CheckMetaDataWrapper
            gap="8px"
            alignItems="center"
          >
            <Button variant="outlined">메타 체크하기</Button>
          </CheckMetaDataWrapper>
        )}
      </Stack>
      {!isViewDetail && <TableActionsPanel actionConfig={actionConfig} />}
      <TableForm
        columnOptions={columnFormOptions}
        hasSelectRows={!isViewDetail}
        tableName="MessageDetailFormTable"
        useTableProps={{
          rowData: MessageDetailDataList,
          control,
          formErrors: errors,
        }}
      />
      <ImportExcelModal
        modalRef={importExcelModalRef}
        onSubmit={(data) => console.log(data)}
      />
      <PreviousMessageInquiryModal
        modalRef={previousMessageInquiryModalRef}
        handleSubmit={(dataTableList) => {
          console.log('PreviousMessageInquiryModal', dataTableList);
        }}
      />
      <SearchMetaDataModal
        modalRef={searchMetaDataModalRef}
        handleSetSelectedRow={handleGetSelectedRow}
      />
    </Box>
  );
};

export default MessageDetail;
