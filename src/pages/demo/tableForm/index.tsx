import { useRef, useState } from 'react';
import { Controller, useFieldArray, useForm } from 'react-hook-form';

import { Add, ArrowDownward, ArrowUpward, Remove } from '@mui/icons-material';
import { Button, MenuItem, Paper, Tooltip, Typography } from '@mui/material';

import PageContentWrapper from '@/components/molecules/pageContentWrapper';
import PageTitle from '@/components/molecules/pageTitle';
import { StyledCommonMessageTitleWrapper } from '@/components/organisms/commonMessageTableForm/styled';
import Header from '@/components/organisms/header';
import ConfirmModal from '@/components/organisms/modals/ConfirmModal';
import SearchMetaDataModal from '@/components/organisms/modals/EIMS30101M';
import ImportExcelModal from '@/components/organisms/modals/EIMS30102M';
import TableForm from '@/components/organisms/table/tableForm';
import {
  checkIsAllGroupRowHasChild,
  useTableFormAction,
} from '@/components/organisms/table/tableForm/hook/useTableFormAction';
import { StyledSelect } from '@/components/organisms/table/tableForm/tablePartitions/styled';
import TableActionsPanel from '@/components/organisms/table/tableView/layout/TableActionsPanel';

import { ImportIcon, PaintIcon, SearchIcon } from '@/assets/icons';
import { columnOptionsCreateHeaderMessage, initFormValue, messageTypeOptions } from '@/pages/demo/tableForm/constant';
import { initFormData } from '@/pages/demo/tableForm/dummyData';
import { createMessageHeaderResolver } from '@/pages/demo/tableForm/model';
import { TCommonHeaderMessageDto, TCreateCommonHeaderMessageData } from '@/pages/demo/tableForm/type';
import { formatCapitalize } from '@/utils/helpers/format';

import { PageActionsWrapper, PageContainer } from '@/styled/components';
import { TBreadcrumb } from '@/types/breadcrumb';
import { IDialogBaseRef, IPlainObject } from '@/types/common';
import { IActionConfig } from '@/types/tableReducer';

const breadcrumbs: TBreadcrumb[] = [
  {
    title: 'Demo',
    path: '/demo',
  },
  {
    title: 'Table Form',
    path: '/demo/table-form',
  },
];

const TableFormExample = () => {
  const importExcelModalRef = useRef<IDialogBaseRef>(null);
  const searchMetaDataModalRef = useRef<IDialogBaseRef>(null);
  const confirmDeleteMetaModalRef = useRef<IDialogBaseRef>(null);

  const handleClickMetaSearch = () => {
    searchMetaDataModalRef.current?.show();
  };

  const handleOpenImportExcelModal = () => {
    importExcelModalRef.current?.show();
  };

  //table form which should be declera in which you want to get the table data
  // can get by handle submit, getValue, ... refer foundation-data-manage/EIMS85103P/index
  const tableUseForm = useForm<TCreateCommonHeaderMessageData>({
    resolver: createMessageHeaderResolver,
    values: { formData: initFormData }, //form data must be put here
    mode: 'onChange',
  });

  const {
    control,
    getValues,
    formState: { isDirty, errors, isValid },
  } = tableUseForm;

  // custom cell render
  const renderFieldTypeCell = (index: number) => (
    <>
      {index === 0 ? (
        <Controller
          name={`formData.${index}.fieldType`}
          control={control}
          rules={{ required: true }}
          render={({ field: { value } }) => (
            <Tooltip
              title={errors.formData?.[index]?.fieldType?.message}
              disableHoverListener={!errors.formData?.[index]?.fieldType?.message}
              disableFocusListener
              disableTouchListener
              followCursor
              placement="bottom-start"
            >
              <Typography variant="base">{formatCapitalize(value)}</Typography>
            </Tooltip>
          )}
        />
      ) : (
        <Controller
          name={`formData.${index}.fieldType`}
          control={control}
          rules={{ required: true }}
          render={({ field: { onChange, value } }) => (
            <Tooltip
              title={errors.formData?.[index]?.fieldType?.message}
              disableHoverListener={!errors.formData?.[index]?.fieldType?.message}
              disableFocusListener
              disableTouchListener
              followCursor
              placement="bottom-start"
            >
              <StyledSelect
                onChange={onChange}
                value={value || 'none'}
                size="small"
                error={!!errors.formData?.[index]?.fieldType?.message}
              >
                <MenuItem
                  disabled
                  value={'none'}
                >
                  -
                </MenuItem>
                {messageTypeOptions.map((item, index) => {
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
      )}
    </>
  );

  // *** column config ***
  // form table columns must have TTableFormColumn type
  // type different -> props different (text, input, dropdown)
  const columnFormOptions = columnOptionsCreateHeaderMessage({ renderFieldTypeCell });

  // require to use action panel in the top of table
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const useFieldMethod = useFieldArray<{ formData: any[] }>({
    control,
    name: 'formData',
  });

  const [selectedAppendValue, setSelectedAppendValue] = useState<TCommonHeaderMessageDto[]>([]); // append list from meta search or improt excel

  const onChangeSelectedSearchValue = (data: TCommonHeaderMessageDto[]) => {
    setSelectedAppendValue(data);
  };

  // function format data to get from meta search modal
  const handleChangeSelectedRow = (data: IPlainObject[]) => {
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

    onChangeSelectedSearchValue(newData as TCommonHeaderMessageDto[]);
  };

  // get action of panel from hook
  const {
    action: {
      handleCreate,
      handleDecreaseOrder,
      handleDelete,
      handleDownLevel,
      handleIncreaseOrder,
      handleUpLevel,
      handleAutoFillByPhysicalNames,
      handleCheckMetaField,
    },
    useTableProps, // table props : selected list, row data ,...
  } = useTableFormAction({
    fieldType: 'fieldType', // this is field name of cell dropdown with type include/group/string/...
    initValue: initFormValue, // create default data
    useFieldMethod, // useFieldArray of this table
    tableUseForm, // useForm of this table
    levelFieldName: 'level', // the name of field is considered the depth of tree
    selectedAppendList: selectedAppendValue, // list data append get from meta search or import from excel
  });

  const { selectedList } = useTableProps;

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
            disabled={selectedList.length === 0}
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
            disabled={selectedList.length === 0}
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
            disabled={selectedList.length === 0}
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
            disabled={selectedList.length === 0}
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
            disabled={selectedList.length === 0}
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
            startIcon={<SearchIcon />}
            onClick={handleClickMetaSearch}
          >
            메타검색
          </Button>
        ),
      },
    ],
  };

  const handleSubmit = () => {
    const tableData = getValues('formData');

    if (isValid) {
      const isAllGroupTypeHasChild = checkIsAllGroupRowHasChild(tableData, 'level', 'fieldType', true);
      if (isAllGroupTypeHasChild.length) {
        // modify your alert here
        return;
      }

      // format your data here

      //call api here
    }
  };

  return (
    <PageContainer>
      <Header>
        <PageTitle
          breadcrumbs={breadcrumbs}
          title="Table Form Demo Page"
        />
        <PageActionsWrapper>
          <Button
            variant="outlined"
            size="large"
            onClick={handleSubmit}
          >
            Testing
          </Button>
        </PageActionsWrapper>
      </Header>

      <PageContentWrapper>
        <Paper sx={{ padding: 3 }}>
          <StyledCommonMessageTitleWrapper>
            <Typography variant="contentTitle">메시지 상세 정보</Typography>

            <Button
              variant="outlined"
              onClick={handleCheckMetaField}
            >
              메타체크하기
            </Button>
          </StyledCommonMessageTitleWrapper>

          {/* example about form table with the collapse inside*/}
          <TableActionsPanel actionConfig={actionConfig} />
          <TableForm
            columnOptions={columnFormOptions} // columns config
            hasSelectRows // has select row or not
            tableName="testFormTableTree" // this is the key of table if 2 table have the same key it will be wrong when running
            showOrderNumber // to show column sequence automatically
            useTableProps={useTableProps} // get from hook useTableFormAction (selected list, data, level field, field type, root level,...)
            // maxHeight={400} // max height of table
            // isLoading // set table loading status
            // isSingleSelect // is use single select? if not it will be multiple
          />
        </Paper>
      </PageContentWrapper>

      <SearchMetaDataModal
        modalRef={searchMetaDataModalRef}
        handleSetSelectedRow={handleChangeSelectedRow}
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
    </PageContainer>
  );
};

export default TableFormExample;
