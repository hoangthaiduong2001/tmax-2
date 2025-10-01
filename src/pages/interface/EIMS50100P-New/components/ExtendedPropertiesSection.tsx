import { useRef } from 'react';
import { useFieldArray, useFormContext } from 'react-hook-form';

import { Add, ArrowDownward, ArrowUpward, Remove, Search } from '@mui/icons-material';
import { Button } from '@mui/material';

import CommonCollapse from '@/components/molecules/commonCollapse';
import ConfirmModal from '@/components/organisms/modals/ConfirmModal';
import TableForm from '@/components/organisms/table/tableForm';
import { useTableFormAction } from '@/components/organisms/table/tableForm/hook/useTableFormAction';
import TableActionsPanel from '@/components/organisms/table/tableView/layout/TableActionsPanel';

import { initExtendedPropertiesData } from '@/pages/interface/EIMS50100P-New/constant';
import { InterfaceModel } from '@/pages/interface/EIMS50100P-New/type';

import { StyledPageContentSection } from '@/styled/components';
import { IDialogBaseRef, IPlainObject } from '@/types/common';
import { TTableFormColumn } from '@/types/tableForm';
import { IActionConfig } from '@/types/tableReducer';

const columnFormOptions: TTableFormColumn<IPlainObject>[] = [
  {
    field: 'key',
    label: 'Key',
    type: 'input',
    placeholder: '공통코드 검색',
    width: 240,
    startAdornment: <Search sx={{ width: '18px', height: '18px', marginRight: '2px' }} />,
  },
  {
    field: 'value',
    label: 'Value',
    type: 'input',
    placeholder: '내용 입력',
  },
];

const ExtendedPropertiesSection = () => {
  const controlForm = useFormContext<InterfaceModel>();

  const confirmDeleteMetaModalRef = useRef<IDialogBaseRef>(null);

  const useFieldMethod = useFieldArray<InterfaceModel>({
    control: controlForm.control,
    name: 'extendedPropertiesTable',
  });

  const {
    action: { handleCreate, handleDelete, handleIncreaseOrder, handleDecreaseOrder },
    useTableProps,
  } = useTableFormAction({
    initValue: initExtendedPropertiesData, // create default data
    useFieldMethod: useFieldMethod, // useFieldArray of this table
    tableUseForm: controlForm, // useForm of this table
    fieldArrayControlPath: 'extendedPropertiesTable',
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
    ],
  };
  return (
    <StyledPageContentSection marginTop>
      <CommonCollapse title="확장 속성">
        <TableActionsPanel actionConfig={actionConfig} />

        <TableForm
          columnOptions={columnFormOptions}
          hasSelectRows
          tableName="ExtendedPropertiesSectionTable"
          showOrderNumber
          fieldArrayControlName="extendedPropertiesTable"
          useTableProps={useTableProps}
        />
      </CommonCollapse>

      <ConfirmModal
        size="xs"
        title="확인하다"
        ref={confirmDeleteMetaModalRef}
      >
        선택한 행을 삭제하시겠습니까?
      </ConfirmModal>
    </StyledPageContentSection>
  );
};

export default ExtendedPropertiesSection;
