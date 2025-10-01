import { useEffect, useState } from 'react';

import { Box, Button, Grid, Stack } from '@mui/material';

import SearchMetaDataForm from '@/components/organisms/modals/EIMS30101M/components/SearchMetaDataForm';
import { filterDefaultValues, searchMetaDataColumnOptions } from '@/components/organisms/modals/EIMS30101M/const';
import { IPropsSearchMetaDataModal, SearchMetaDataType } from '@/components/organisms/modals/EIMS30101M/type';
import FormModal from '@/components/organisms/modals/FormModal';
import TableView from '@/components/organisms/table/tableView';
import useTableView from '@/components/organisms/table/tableView/hooks/useTable';
import { TableViewActions } from '@/components/organisms/table/tableView/state/action';

import { MetaFieldInfoDto } from '@/apis/generated/data-contracts';
import { useGetMetaList } from '@/apis/hooks/meta.hooks';
import { Alert } from '@/utils/alert';

import { maxModalBodyHeight } from '@/constants/maxModalBodyHeight';
import { SortDirectionTypes } from '@/constants/table';
import { IPlainObject } from '@/types/common';

const SearchMetaDataModal = (props: IPropsSearchMetaDataModal) => {
  const [selectedRowOnMetaTable, setSelectedRowOnMetaTable] = useState<IPlainObject[]>([]);
  const [selectedRowForSubmit, setSelectedRowForSubmit] = useState<IPlainObject[]>([]);
  const [open, setOpen] = useState<boolean>(false);

  const handleCloseModalMetaSearch = () => {
    props.modalRef?.current?.hide();
  };

  const handleApplyModalMetaSearch = () => {
    props.handleSetSelectedRow(selectedRowForSubmit);
    props.modalRef?.current?.hide();
    setSelectedRowOnMetaTable([]);
    setSelectedRowForSubmit([]);
  };

  const {
    dispatch: tableViewDispatch,
    queryParams: tableFilter,
    tableConfig,
    selectedRows: tableViewSelectedRows,
  } = useTableView<MetaFieldInfoDto, SearchMetaDataType>({
    filterDefault: filterDefaultValues,
    sortDefault: {
      field: 'resourceId',
      direction: SortDirectionTypes.ASC,
    },
  });

  const { data: metaResponse, isFetching } = useGetMetaList({
    queryParams: {
      ...tableFilter,
      pageSize: tableFilter.pageSize,
      pageNumber: tableFilter.pageNumber,
    },
    enabled: open,
    onError: (res) => {
      Alert(res.message || 'Something went wrong', 'Severe');
    },
  });

  const onChangeSearchForm = (filterData: SearchMetaDataType) => {
    TableViewActions.changeFilterServer(tableViewDispatch)(filterData);
    setSelectedRowOnMetaTable([]);
    setSelectedRowForSubmit([]);
  };

  const onVisibleModal = (isOpen: boolean) => {
    setOpen(isOpen);
    TableViewActions.changeFilterServer(tableViewDispatch)({});
    setSelectedRowOnMetaTable([]);
    setSelectedRowForSubmit([]);
  };

  useEffect(() => {
    setSelectedRowForSubmit([...tableViewSelectedRows]);
    setSelectedRowOnMetaTable(tableViewSelectedRows);
  }, [tableViewSelectedRows]);

  return (
    <FormModal
      ref={props.modalRef}
      title="메타 검색"
      size="xxxl"
      toggleOpen={onVisibleModal}
      open={open}
    >
      <Grid
        container
        maxHeight={maxModalBodyHeight}
        overflow="auto"
      >
        <Grid
          item
          xs={6}
          paddingRight={5}
        >
          <SearchMetaDataForm onChange={onChangeSearchForm} />
          <TableView
            tableName="SearchMetaDataTable"
            primaryKey="resourceId"
            totalCountTitle="메타 검색결과"
            maxHeight={500}
            rows={metaResponse?.content || []}
            selectedRows={selectedRowOnMetaTable}
            dispatch={tableViewDispatch}
            columnOptions={searchMetaDataColumnOptions}
            isLoading={isFetching}
            showOrderNumber
            hasSelectRows
            tableConfig={{ ...tableConfig, totalCount: metaResponse?.totalElements || 0 }}
            showPaging
          />
        </Grid>
        <Grid
          item
          xs={6}
        >
          <Box
            paddingY={5}
            paddingX={6}
            border="1px solid"
            height="100%"
            borderColor={(theme) => theme.palette.border['01']}
          >
            <TableView
              tableName="selectMeta"
              primaryKey="resourceId"
              maxHeight={575}
              rows={selectedRowForSubmit}
              selectedRows={selectedRowOnMetaTable}
              dispatch={tableViewDispatch}
              columnOptions={searchMetaDataColumnOptions}
              tableConfig={{ ...tableConfig, totalCount: selectedRowForSubmit.length }}
              showOrderNumber
              hasSelectRows
              totalCountTitle="선택된 메타"
            />
          </Box>
        </Grid>
      </Grid>
      <Stack
        marginTop={4}
        justifyContent="flex-end"
        gap={3}
      >
        <Button
          variant="text"
          color="secondary"
          onClick={handleCloseModalMetaSearch}
        >
          취소
        </Button>
        <Button
          variant="contained"
          onClick={handleApplyModalMetaSearch}
          disabled={selectedRowForSubmit.length === 0}
        >
          적용하기
        </Button>
      </Stack>
    </FormModal>
  );
};

export default SearchMetaDataModal;
