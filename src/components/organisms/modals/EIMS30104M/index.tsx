import { useState } from 'react';

import { Box, Button, Grid, Stack, Typography } from '@mui/material';

import {
  headerMessageColumnsConfig,
  headerMessageDetailColumnsConfig,
} from '@/components/organisms/modals/EIMS30104M/constants';
import FilterPanel from '@/components/organisms/modals/EIMS30104M/FilterPanel';
import { TFilterSearchType, TPropsHeaderCommonMessageModal } from '@/components/organisms/modals/EIMS30104M/types';
import FormModal from '@/components/organisms/modals/FormModal';
import TableView from '@/components/organisms/table/tableView';
import useTableView from '@/components/organisms/table/tableView/hooks/useTable';
import { TableViewActions } from '@/components/organisms/table/tableView/state/action';

import {
  GetMessageListPageParamsDto,
  MessageFieldDto,
  MessageInfoDto,
  TypeEnum,
} from '@/apis/generated/data-contracts';
import { useGetMessageByResourceId, useGetMessageList } from '@/apis/hooks/message.hooks';
import { Alert } from '@/utils/alert';
import { convertToFullDate } from '@/utils/helpers/date';
import { isSubObject } from '@/utils/helpers/format';

import { maxModalBodyHeight } from '@/constants/maxModalBodyHeight';
import { SortDirectionTypes } from '@/constants/table';
import { StyledWrapper } from '@/styled/components';
import { ITableViewColumnOption } from '@/types/tableView';

const CommonHeaderMessageModal = (props: TPropsHeaderCommonMessageModal) => {
  const [selectedRowData, setSelectedRowData] = useState<MessageInfoDto | undefined>(undefined);
  const [open, setOpen] = useState(false);

  const handleClearData = () => {
    setSelectedRowData(undefined);
    TableViewActions.changeSelectedRows(tableViewDispatchList)([]);
  };

  const onVisibleModal = (isOpen: boolean) => {
    handleClearData();
    setOpen(isOpen);
    handleSearch({});
  };

  const handleCloseModal = () => {
    handleClearData();
    setOpen(false);
  };

  const handleSubmit = () => {
    if (props.onSubmit && selectedRowData) {
      props.onSubmit(selectedRowData);
    }
    handleCloseModal();
  };

  const handleRowClick = (rowData: MessageInfoDto) => {
    setSelectedRowData(rowData);
  };

  const columnOptions: ITableViewColumnOption<MessageInfoDto>[] = [
    ...headerMessageColumnsConfig,
    {
      field: 'creationDate',
      label: '작성일',
      width: 100,
      sortable: true,
      valueRenderAs: (rowData: MessageInfoDto) => (
        <span>{rowData?.creationDate ? convertToFullDate(rowData.creationDate) : ''}</span>
      ),
    },
  ];

  const {
    dispatch: tableViewDispatchList,
    queryParams,
    tableConfig: tableConfigList,
    selectedRows: tableViewSelectedRowsList,
  } = useTableView<MessageInfoDto, GetMessageListPageParamsDto>({
    sortDefault: {
      field: 'creationDate',
      direction: SortDirectionTypes.DESC,
    },
  });

  const {
    dispatch: tableViewDispatchDetail,
    tableConfig: tableConfigDetail,
    selectedRows: tableViewSelectedRowsDetail,
  } = useTableView<MessageFieldDto>({
    sortDefault: {
      field: 'level',
      direction: SortDirectionTypes.ASC,
    },
  });

  const {
    data: messageHeaderList,
    isFetching,
    refetch,
  } = useGetMessageList({
    queryParams: {
      ...queryParams,
      type: TypeEnum.HEADER,
    },
    onError: (error) => {
      Alert(error?.message || 'Some thing went wrong', 'Severe');
    },
    enabled: open,
  });

  const { data: messageHeaderDetail, isFetching: isFetchingDetail } = useGetMessageByResourceId({
    resourceId: selectedRowData?.resourceId as number,
  });

  const handleSearch = (values: TFilterSearchType) => {
    if (isSubObject(queryParams, values)) {
      refetch();
    } else {
      TableViewActions.changeFilterServer(tableViewDispatchList)(values);
    }

    handleClearData();
  };

  return (
    <Box>
      <FormModal
        toggleOpen={onVisibleModal}
        open={open}
        ref={props.modalRef}
        title="공통헤더 메시지 조회"
        size="xxxl"
      >
        <Grid
          container
          height={maxModalBodyHeight}
        >
          <Grid
            item
            xs={6}
            paddingRight={6}
            overflow={'auto'}
            maxHeight={maxModalBodyHeight}
          >
            <FilterPanel
              handleSearch={handleSearch}
              isOpen={open}
            />
            <TableView<MessageInfoDto>
              tableName="headerMessageTable"
              primaryKey="messageId"
              rows={messageHeaderList?.content || []}
              selectedRows={tableViewSelectedRowsList}
              dispatch={tableViewDispatchList}
              columnOptions={columnOptions}
              tableConfig={{ ...tableConfigList, totalCount: messageHeaderList?.totalElements || 0 }}
              showOrderNumber
              isLoading={isFetching}
              onRowClick={handleRowClick}
              totalCountTitle="검색결과"
              useClickedToSelect
              showPaging
              totalCountHelperMessage={'등록된 공통헤더메시지 전체를 기준으로 기본 조회합니다'}
            />
          </Grid>
          <Grid
            item
            maxHeight={maxModalBodyHeight}
            xs={6}
            overflow={'auto'}
          >
            <StyledWrapper>
              <Stack paddingBottom={5}>
                <Typography variant="contentSubTitle">선택된 메시지 상세</Typography>
              </Stack>
              <TableView<MessageFieldDto>
                tableName="headerMessageDetailTable"
                primaryKey="level"
                rows={messageHeaderDetail?.messageFields || []}
                selectedRows={tableViewSelectedRowsDetail}
                dispatch={tableViewDispatchDetail}
                columnOptions={headerMessageDetailColumnsConfig}
                tableConfig={{ ...tableConfigDetail, totalCount: messageHeaderDetail?.messageFields?.length || 0 }}
                showOrderNumber
                isLoading={isFetchingDetail}
                levelFieldName="level"
              />
            </StyledWrapper>
          </Grid>
        </Grid>
        <Stack
          display="flex"
          justifyContent="flex-end"
          gap="10px"
          marginTop={'16px'}
        >
          <Button
            variant="text"
            color="secondary"
            onClick={handleCloseModal}
          >
            취소
          </Button>
          <Button onClick={handleSubmit}>적용하기</Button>
        </Stack>
      </FormModal>
    </Box>
  );
};

export default CommonHeaderMessageModal;
