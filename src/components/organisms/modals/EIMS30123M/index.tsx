import { useState } from 'react';

import { Box, Button, Stack, Typography } from '@mui/material';

import LabelField from '@/components/atoms/label';
import { CommonCodeFilterFormType } from '@/components/organisms/modals/EIMS30113M/types';
import { columnCommonCodeProps } from '@/components/organisms/modals/EIMS30123M/const';
import { ISearchCommonCodeProps } from '@/components/organisms/modals/EIMS30123M/type';
import FormModal from '@/components/organisms/modals/FormModal';
import TableView from '@/components/organisms/table/tableView';
import useTableView from '@/components/organisms/table/tableView/hooks/useTable';
import { TableViewActions } from '@/components/organisms/table/tableView/state/action';

import { CommonCodeInfoDto, CommonCodePropertyDto } from '@/apis/generated/data-contracts';
import { useGetCommonCodeByCode } from '@/apis/hooks/commonCode.hooks';
import { Alert } from '@/utils/alert';

import { FormControlContainer } from '@/styled/components';
import { ControlWrapper, FormControlLabelWrapper } from '@/styled/form';

const SearchCommonCodeProps = ({ onSubmit, modalRef, code }: ISearchCommonCodeProps) => {
  const [open, setOpen] = useState<boolean>(false);
  const [dataTableWithMainCode, setDataTableWithMainCode] = useState<CommonCodePropertyDto[]>([]);

  const {
    dispatch: tableDispatch,
    tableConfig,
    selectedRows: tableViewSelectedRows,
  } = useTableView<CommonCodeInfoDto, CommonCodeFilterFormType>({});

  const { data: commonCodeByCode, isLoading } = useGetCommonCodeByCode({
    code: code,
    onError: (res) => {
      Alert(res.message || 'Something went wrong', 'Severe');
    },
    onSuccess: (res) => {
      const dataTableWithMainCode = res?.properties?.map((item) => ({ ...item, codeInParent: code }));
      setDataTableWithMainCode(dataTableWithMainCode || []);
    },
    enabled: !!code && open,
  });

  const handleClear = () => {
    TableViewActions.changeSelectedRows(tableDispatch)([]);
  };

  const onVisibleModal = (isOpen: boolean) => {
    handleClear();
    setOpen(isOpen);
  };

  const handleSumbit = () => {
    onSubmit(tableViewSelectedRows[0]);

    onVisibleModal(false);
  };

  return (
    <FormModal
      title={
        <>
          <Typography variant="contentTitle">공통코드 상세 조회결과 </Typography>
          <Typography
            variant="contentTitle"
            sx={{ color: (theme) => theme.palette.blue[500] }}
          >
            {commonCodeByCode?.properties?.length}
          </Typography>
        </>
      }
      ref={modalRef}
      size="m"
      open={open}
      toggleOpen={onVisibleModal}
    >
      <FormControlContainer borderAll>
        <FormControlLabelWrapper>
          <LabelField
            label={'공통코드ID'}
            sx={{ minWidth: '160px' }}
          />
          <ControlWrapper>
            <Typography>{code}</Typography>
          </ControlWrapper>
        </FormControlLabelWrapper>
      </FormControlContainer>
      <Box
        minHeight="460px"
        padding="10px 0px"
      >
        <TableView<CommonCodePropertyDto>
          primaryKey="resourceId"
          rows={dataTableWithMainCode || []}
          dispatch={tableDispatch}
          tableConfig={{ ...tableConfig, totalCount: commonCodeByCode?.properties?.length || 0 }}
          columnOptions={columnCommonCodeProps}
          showOrderNumber
          useClickedToSelect
          hasSelectRows={false}
          selectedRows={tableViewSelectedRows}
          tableName="commonCodePropsListTable"
          maxHeight={410}
          isLoading={isLoading}
        />
      </Box>

      <Stack
        justifyContent="flex-end"
        gap={3}
      >
        <Button
          variant="text"
          color="inherit"
          onClick={() => onVisibleModal(false)}
        >
          취소
        </Button>
        <Button
          disabled={tableViewSelectedRows.length === 0}
          onClick={handleSumbit}
        >
          적용하기
        </Button>
      </Stack>
    </FormModal>
  );
};

export default SearchCommonCodeProps;
