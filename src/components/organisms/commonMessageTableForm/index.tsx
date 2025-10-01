import { ReactNode, useRef, useState } from 'react';
import { Controller, Path, PathValue, UseFormReturn } from 'react-hook-form';

import { Add, ArrowDownward, ArrowUpward, Remove } from '@mui/icons-material';
import { Button, MenuItem, Tooltip, Typography } from '@mui/material';

import {
  columnOptionsCreateHeaderMessage,
  messageTypeOptions,
} from '@/components/organisms/commonMessageTableForm/constants';
import { StyledCommonMessageTitleWrapper } from '@/components/organisms/commonMessageTableForm/styled';
import { TMessageFieldDto, TMessageFieldTableDto } from '@/components/organisms/commonMessageTableForm/type';
import { formatRepeatType } from '@/components/organisms/message/utils';
import ConfirmModal from '@/components/organisms/modals/ConfirmModal';
import SearchMetaDataModal from '@/components/organisms/modals/EIMS30101M';
import ImportExcelModal from '@/components/organisms/modals/EIMS30102M';
import MessageInquiryModal from '@/components/organisms/modals/EIMS30105M';
import OverflowTip from '@/components/organisms/table/shared/components/OverflowTip';
import TableForm from '@/components/organisms/table/tableForm';
import { UseTableFormActionResponse } from '@/components/organisms/table/tableForm/hook/types';
import { StyledSelect } from '@/components/organisms/table/tableForm/tablePartitions/styled';
import { ETableColumnTypes } from '@/components/organisms/table/tableForm/tablePartitions/TableRow';
import TableActionsPanel from '@/components/organisms/table/tableView/layout/TableActionsPanel';

import {
  ExcelConvertDataDto,
  MessageDetailDto,
  MessageTypeFieldDto,
  MessageTypeFieldInputTypeEnum,
  SaveMessageFieldRequestFieldTypeEnum,
} from '@/apis/generated/data-contracts';
import { CheckIcon, HistoryIcon, ImportIcon, PaintIcon, SearchIcon } from '@/assets/icons';
import { initCommonHeaderMessageFormValue } from '@/pages/foundation-data-manage/EIMS85103P/constants';

import { IDialogBaseRef, IOption, IPlainObject } from '@/types/common';
import { TTableFormColumn } from '@/types/tableForm';
import { IActionConfig, TActionElement } from '@/types/tableReducer';

const CommonMessageTableForm = <TTableUseForm extends IPlainObject = { formData: TMessageFieldTableDto[] }>({
  tableUseForm,
  onChangeSelectedSearchValue,
  tableTitle,
  hasMetaCheckButton = true,
  extendedProperties,
  useTableAction,
  hasMessageLookupButton,
  tableName,
  maxHeight,
  isUseIncludeType,
  fieldTypeOption,
  fieldArrayControlPath = 'formData' as Path<TTableUseForm>,
  onChangeSelectedInlcudedMessageFields,
  businessSystemCode,
  messageType,
  isClickedMetaCheck,
}: {
  tableUseForm: UseFormReturn<TTableUseForm>;
  onChangeSelectedSearchValue: (data: TMessageFieldDto[]) => void;
  tableTitle: ReactNode;
  hasMetaCheckButton?: boolean;
  extendedProperties?: MessageTypeFieldDto[];
  useTableAction: UseTableFormActionResponse<TMessageFieldDto, TTableUseForm>;
  hasMessageLookupButton?: boolean;
  tableName: string;
  maxHeight?: number;
  isUseIncludeType?: boolean;
  fieldTypeOption?: IOption<string>[];
  fieldArrayControlPath?: Path<TTableUseForm>;
  onChangeSelectedInlcudedMessageFields?: (data: {
    messageFieldData: TMessageFieldDto[];
    index: number;
    includeInfo: {
      resourceId?: number;
      messageId?: string;
      name?: string;
    };
  }) => void;
  businessSystemCode?: string;
  messageType?: string;
  isClickedMetaCheck?: boolean;
}) => {
  const { action: tableAction, useTableProps } = useTableAction;

  const {
    handleCreate,
    handleDelete,
    handleUpLevel,
    handleDownLevel,
    handleIncreaseOrder,
    handleDecreaseOrder,
    handleAutoFillByPhysicalNames,
    handleCheckMetaField,
    handleOpenIncludeCollapse,
  } = tableAction;

  const importExcelModalRef = useRef<IDialogBaseRef>(null);
  const searchMetaDataModalRef = useRef<IDialogBaseRef>(null);
  const confirmDeleteMetaModalRef = useRef<IDialogBaseRef>(null);
  const messageLookupModalRef = useRef<IDialogBaseRef>(null);
  const executeModalRef = useRef<IDialogBaseRef>(null);
  const [currentIncludeIndex, setCurrentIncludeIndex] = useState<number>(0);

  const handleClickMessageLookup = () => {
    messageLookupModalRef.current?.show();
  };

  const handleClickMetaSearch = () => {
    searchMetaDataModalRef.current?.show();
  };

  const handleOpenImportExcelModal = () => {
    importExcelModalRef.current?.show();
  };
  const formatMessageData = (messageData: IPlainObject[] | undefined, isUploadExcel?: boolean) => {
    const newMessageData =
      messageData?.map((message) => {
        const properties = {};

        const { level = 1, sequence = 0, encryption = '', mask = '' } = message;
        if (isUploadExcel && message?.properties && message?.properties?.length) {
          message?.properties?.map((property: IPlainObject) => {
            const isHasField = columnFormOptions.find(
              (columnField) => property?.key && columnField.field === property?.key
            );
            if (isHasField && property?.key) {
              properties[property?.key] = property?.value;
            }
          });
        }

        return {
          ...initCommonHeaderMessageFormValue,
          ...message,
          level: Number(level),
          sequence: Number(sequence),
          encryption: encryption.toString(),
          mask: mask.toString(),
          ...properties,
        };
      }) || [];

    return newMessageData as TMessageFieldDto[];
  };
  const handleChangeSelectedMetaSearch = (data: IPlainObject[]) => {
    const newData = formatMessageData(data);

    onChangeSelectedSearchValue(newData);
  };

  const handleChangeSelectedPreviousMessage = (data?: MessageDetailDto) => {
    const { messageFields } = data || {};

    const newData = formatMessageData(messageFields);

    onChangeSelectedSearchValue(newData);
  };

  const handleChangeImportExcel = (data: ExcelConvertDataDto) => {
    const newData = formatMessageData(data, true);

    onChangeSelectedSearchValue(newData);
  };

  const {
    control,
    watch,
    setValue,
    formState: { errors },
  } = tableUseForm;

  const { selectedList, rowData } = useTableProps;

  const actionConfig: IActionConfig = {
    primaryActions: [
      {
        type: 'button',
        renderAs: () => (
          <Button
            size="small"
            color="secondary"
            variant="contained"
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
            size="small"
            color="secondary"
            variant="contained"
            startIcon={<Remove />}
            disabled={!selectedList.length}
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
            size="small"
            color="secondary"
            variant="contained"
            startIcon={<ArrowUpward />}
            onClick={handleIncreaseOrder}
            disabled={!selectedList.length || rowData?.length < 2}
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
            size="small"
            color="secondary"
            variant="contained"
            startIcon={<ArrowDownward />}
            onClick={handleDecreaseOrder}
            disabled={!selectedList.length || rowData?.length < 2}
          >
            아래로
          </Button>
        ),
      },

      {
        type: 'button',
        renderAs: () => (
          <Button
            size="small"
            color="secondary"
            variant="contained"
            startIcon={<Add />}
            onClick={handleUpLevel}
            disabled={!selectedList.length || rowData?.length < 2}
          >
            Lv
          </Button>
        ),
      },

      {
        type: 'button',
        renderAs: () => (
          <Button
            size="small"
            color="secondary"
            variant="contained"
            startIcon={<Remove />}
            onClick={handleDownLevel}
            disabled={!selectedList.length || rowData?.length < 2}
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
            size="small"
            color="secondary"
            variant="contained"
            startIcon={<PaintIcon />}
            onClick={handleAutoFillByPhysicalNames}
            disabled={!rowData?.length}
          >
            메타채우기
          </Button>
        ),
      },
      {
        type: 'button',
        renderAs: () => (
          <Button
            size="small"
            color="secondary"
            variant="contained"
            startIcon={<ImportIcon />}
            onClick={handleOpenImportExcelModal}
          >
            액셀로등록하기
          </Button>
        ),
      },
      ...(hasMessageLookupButton
        ? [
            {
              type: 'button',
              renderAs: () => (
                <Button
                  variant="contained"
                  size="small"
                  color="secondary"
                  startIcon={<HistoryIcon />}
                  onClick={handleClickMessageLookup}
                >
                  이전메시지 조회
                </Button>
              ),
            } as TActionElement,
          ]
        : []),
      {
        type: 'button',
        renderAs: () => (
          <Button
            size="small"
            color="secondary"
            variant="contained"
            startIcon={<SearchIcon />}
            onClick={handleClickMetaSearch}
          >
            메타검색
          </Button>
        ),
      },
    ],
  };

  const renderFieldTypeCell = (index: number) => {
    const [currentRowLevel, currentRowFieldType, nextRowLevel] = watch([
      `${fieldArrayControlPath}.${index}.level`,
      `${fieldArrayControlPath}.${index}.fieldType`,
      `${fieldArrayControlPath}.${index + 1}.level`,
    ] as Path<TTableUseForm>[]);

    const isDisableDropdown =
      (nextRowLevel &&
        currentRowLevel &&
        currentRowLevel < nextRowLevel &&
        SaveMessageFieldRequestFieldTypeEnum.GROUP === SaveMessageFieldRequestFieldTypeEnum[currentRowFieldType]) ||
      SaveMessageFieldRequestFieldTypeEnum.INCLUDE === SaveMessageFieldRequestFieldTypeEnum[currentRowFieldType];

    return (
      <Controller
        name={`${fieldArrayControlPath}.${index}.fieldType` as Path<TTableUseForm>}
        control={control}
        key={index}
        rules={{ required: true }}
        render={({ field: { onChange, value } }) => (
          <Tooltip
            followCursor
            disableFocusListener
            disableTouchListener
            placement="bottom-start"
            disableHoverListener={!errors?.[fieldArrayControlPath]?.[index]?.fieldType?.message}
            title={errors?.[fieldArrayControlPath]?.[index]?.fieldType?.message}
          >
            <StyledSelect
              size="small"
              onChange={(data) => {
                setCurrentIncludeIndex(index);
                onChange(data);

                if (data?.target.value === SaveMessageFieldRequestFieldTypeEnum.INCLUDE) {
                  executeModalRef.current?.show();
                }
              }}
              disabled={isDisableDropdown}
              value={value || 'none'}
              error={!!errors?.[fieldArrayControlPath]?.[index]?.fieldType?.message}
            >
              <MenuItem
                disabled
                value={'none'}
              />
              {(fieldTypeOption ? fieldTypeOption : messageTypeOptions(isUseIncludeType)).map((item, index) => {
                return (
                  <MenuItem
                    key={index}
                    value={item.value}
                  >
                    {item.label}
                  </MenuItem>
                );
              })}
            </StyledSelect>
          </Tooltip>
        )}
      />
    );
  };

  const renderRepeatTypeCell = (index: number) => {
    const arraySize = watch(`${fieldArrayControlPath}.${index}.arraySize` as Path<TTableUseForm>);

    return (
      <OverflowTip>
        <Typography>{formatRepeatType(arraySize)}</Typography>
      </OverflowTip>
    );
  };

  const columnFormOptions = [
    ...columnOptionsCreateHeaderMessage({ renderFieldTypeCell, renderRepeatTypeCell }),
    ...(extendedProperties
      ? extendedProperties.map((property) => {
          return {
            field: property.code,
            label: property.name,
            type: (() => {
              switch (property.inputType) {
                case MessageTypeFieldInputTypeEnum.TEXT:
                  return ETableColumnTypes.INPUT;
                case MessageTypeFieldInputTypeEnum.SELECT_BOX:
                  return ETableColumnTypes.DROPDOWN;
                case MessageTypeFieldInputTypeEnum.COMBO_BOX:
                  return ETableColumnTypes.DROPDOWN;
                default:
                  return ETableColumnTypes.TEXT;
              }
            })(),
            width: 120,
            defaultValue: property.defaultValue
              ? property.defaultValue
              : property.optionList && property.optionList.length
              ? property.optionList[0]?.value
              : '',
            optionData: property.optionList && property.optionList.length ? property.optionList : [],
          } as TTableFormColumn<IPlainObject>;
        })
      : []),
  ];

  return (
    <>
      <StyledCommonMessageTitleWrapper>
        <Typography variant="contentTitle">{tableTitle}</Typography>

        {hasMetaCheckButton && (
          <Button
            variant="contained"
            onClick={handleCheckMetaField}
            disabled={!rowData?.length}
            startIcon={isClickedMetaCheck && <CheckIcon />}
          >
            {isClickedMetaCheck ? '메타체크완료' : '메타체크하기'}
          </Button>
        )}
      </StyledCommonMessageTitleWrapper>

      <TableActionsPanel actionConfig={actionConfig} />

      <TableForm
        hasSelectRows
        showOrderNumber
        columnOptions={columnFormOptions}
        useTableProps={useTableProps}
        tableName={tableName}
        maxHeight={maxHeight}
        fieldArrayControlName={fieldArrayControlPath}
        handleOpenIncludeCollapse={handleOpenIncludeCollapse}
      />

      <SearchMetaDataModal
        modalRef={searchMetaDataModalRef}
        handleSetSelectedRow={handleChangeSelectedMetaSearch}
      />

      <ConfirmModal
        size="xs"
        title="확인하다"
        ref={confirmDeleteMetaModalRef}
      >
        선택한 행을 삭제하시겠습니까?
      </ConfirmModal>

      <MessageInquiryModal
        modalRef={messageLookupModalRef}
        type="previousMessageInquiry"
        handleSubmit={handleChangeSelectedPreviousMessage}
        businessSystemCode={businessSystemCode || undefined}
        format={messageType || undefined}
      />

      <ImportExcelModal
        modalRef={importExcelModalRef}
        onSubmit={handleChangeImportExcel}
      />

      <MessageInquiryModal
        modalRef={executeModalRef}
        type="messageInquiry"
        handleSubmit={(data) => {
          if (!data?.messageFields?.length) {
            setValue(
              `${fieldArrayControlPath}.${currentIncludeIndex}.fieldType` as Path<TTableUseForm>,
              '' as PathValue<TTableUseForm, Path<TTableUseForm>>
            );
            return;
          }

          onChangeSelectedInlcudedMessageFields?.({
            messageFieldData: (data?.messageFields || []) as TMessageFieldDto[],
            index: currentIncludeIndex,
            includeInfo: {
              resourceId: data?.resourceId,
              messageId: data?.messageId,
              name: data?.name,
            },
          });
        }}
        handleClose={() => {
          setValue(
            `${fieldArrayControlPath}.${currentIncludeIndex}.fieldType` as Path<TTableUseForm>,
            '' as PathValue<TTableUseForm, Path<TTableUseForm>>
          );
        }}
        businessSystemCode={businessSystemCode || undefined}
        format={messageType || undefined}
      />
    </>
  );
};

export default CommonMessageTableForm;
