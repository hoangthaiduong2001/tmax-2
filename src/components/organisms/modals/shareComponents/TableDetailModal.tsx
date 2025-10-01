import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import { Box, Divider, Stack, Typography } from '@mui/material';

import { messageDetailTableColumnsConfig } from '@/components/organisms/modals/shareComponents/const';
import TableView from '@/components/organisms/table/tableView';
import useTableView from '@/components/organisms/table/tableView/hooks/useTable';

import { GetMessageDetailDataDto } from '@/apis/generated/data-contracts';
import ExpandWrapper from '@/pages/interface/EIMS50100P/components/ExpandWrapper';

import { SortDirectionTypes } from '@/constants/table';
import theme from '@/theme';

const TableDetailModal = ({ dataDetail, isLoading }: { dataDetail?: GetMessageDetailDataDto; isLoading?: boolean }) => {
  const {
    dispatch: tableViewDispatch,
    queryParams: tableFilter,
    selectedRows: tableViewSelectedRows,
  } = useTableView({
    sortDefault: {
      field: 'resourceId',
      direction: SortDirectionTypes.ASC,
    },
    filterDefault: {},
  });

  return dataDetail ? (
    <Stack
      sx={{
        overflowY: 'auto',
        overflowX: 'hidden',
      }}
      direction="column"
      border={(theme) => `1px solid ${theme.palette.border['01']}`}
      divider={<Divider />}
    >
      <Typography
        padding={5}
        variant="contentSubTitle"
      >
        선택된 메시지 상세
      </Typography>

      <Box padding={5}>
        <ExpandWrapper title="공통메시지">
          <>
            {dataDetail?.commonMessages?.length ? (
              dataDetail.commonMessages.map((data, idx) => (
                <TableView
                  key={data.resourceId}
                  showOrderNumber
                  primaryKey="resourceId"
                  maxHeight={575}
                  rows={dataDetail?.commonMessages?.[idx].messageFields || []}
                  selectedRows={tableViewSelectedRows}
                  dispatch={tableViewDispatch}
                  columnOptions={messageDetailTableColumnsConfig}
                  isSingleSelect
                  levelFieldName="level"
                  tableName={'commonMessagesFieldsDetail_' + idx}
                  isShowTableTitle={false}
                />
              ))
            ) : (
              <TableView
                showOrderNumber
                primaryKey="resourceId"
                rows={[]}
                columnOptions={messageDetailTableColumnsConfig}
                levelFieldName="level"
                tableName="commonMessagesFieldsDetail"
              />
            )}
          </>
        </ExpandWrapper>
      </Box>

      <Box padding={5}>
        <ExpandWrapper title="상위메시지">
          <>
            {dataDetail?.parentMessages?.length ? (
              dataDetail.parentMessages.map((data, idx) => (
                <TableView
                  key={data.resourceId}
                  showOrderNumber
                  primaryKey="resourceId"
                  maxHeight={575}
                  rows={dataDetail?.parentMessages?.[idx].messageFields || []}
                  selectedRows={tableViewSelectedRows}
                  dispatch={tableViewDispatch}
                  columnOptions={messageDetailTableColumnsConfig}
                  isSingleSelect
                  levelFieldName="level"
                  tableName={'parentMessagesFieldsDetail_' + idx}
                  isShowTableTitle={false}
                />
              ))
            ) : (
              <TableView
                showOrderNumber
                primaryKey="resourceId"
                rows={[]}
                columnOptions={messageDetailTableColumnsConfig}
                levelFieldName="level"
                tableName="parentMessagesFieldsDetail"
              />
            )}
          </>
        </ExpandWrapper>
      </Box>

      <Box padding={5}>
        <ExpandWrapper title="메시지내용">
          <TableView
            showOrderNumber
            primaryKey="resourceId"
            maxHeight={575}
            rows={dataDetail.messageFields || []}
            selectedRows={tableViewSelectedRows}
            dispatch={tableViewDispatch}
            columnOptions={messageDetailTableColumnsConfig}
            isSingleSelect
            levelFieldName="level"
            tableName="messageFieldsDetail"
            isShowTableTitle={false}
          />
        </ExpandWrapper>
      </Box>
    </Stack>
  ) : (
    <Box
      sx={{
        height: '100%',
        border: '1px solid #ECEEF0',
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
      }}
    >
      <Typography
        padding={5}
        variant="contentSubTitle"
      >
        선택된 메시지 상세
      </Typography>
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        sx={{ flex: 1, flexDirection: 'row' }}
      >
        <ErrorOutlineIcon sx={{ fontSize: '18px', color: theme.palette.purple[500] }} />
        <Typography
          variant="body1"
          sx={{ color: theme.palette.purple[500] }}
        >
          왼쪽 검색결과에서 적용할 메시지를 선택해주세요.
        </Typography>
      </Box>
    </Box>
  );
};

export default TableDetailModal;
