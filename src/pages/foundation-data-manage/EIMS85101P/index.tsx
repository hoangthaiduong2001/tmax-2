import { useLocation, useNavigate } from 'react-router-dom';

import { Add } from '@mui/icons-material';
import { Button } from '@mui/material';

import PageTitle from '@/components/molecules/pageTitle';
import Header from '@/components/organisms/header';
import TableView from '@/components/organisms/table/tableView';
import useTableView from '@/components/organisms/table/tableView/hooks/useTable';
import { TableViewActions } from '@/components/organisms/table/tableView/state/action';

import { MessageTypeInfoDto, MessageTypePageQueryDto } from '@/apis/generated/data-contracts';
import { useGetMessageTypeList } from '@/apis/hooks/messageType.hook';
import FilterPanel from '@/pages/foundation-data-manage/EIMS85101P/components/FilterPanel';
import {
  messageTypeBreadcrumb,
  messageTypeColumnOptions,
  totalOptionValue,
} from '@/pages/foundation-data-manage/EIMS85101P/const';
import { TFilterSearchRequest } from '@/pages/foundation-data-manage/EIMS85101P/types';
import { paths } from '@/routes/paths';
import { convertBooleanString, isSubObject } from '@/utils/helpers/format';
import { getRoute } from '@/utils/helpers/route';
import useClearLocationState from '@/utils/hooks/useClearLocationState';

import { SortDirectionTypes } from '@/constants/table';
import { PageActionsWrapper, PageContentWrapper, StyledPageContentSection } from '@/styled/components';

const MessageTypeExInfoManagement = () => {
  useClearLocationState();
  const navigate = useNavigate();
  const { pathname, state } = useLocation();

  const {
    dispatch: tableViewDispatch,
    selectedRows: tableViewSelectedRows,
    queryParams,
    tableConfig,
  } = useTableView<MessageTypeInfoDto, TFilterSearchRequest>({
    filterDefault: state?.queryParams || { inUse: true },
    sortDefault: {
      field: state?.queryParams?.sortKey || 'creationDate',
      direction: state?.queryParams?.sortType ? state?.queryParams?.sortType.toLowerCase() : SortDirectionTypes.DESC,
    },
  });

  const {
    data: messageTypeResponse = {},
    isFetching,
    refetch,
  } = useGetMessageTypeList({
    queryParams: queryParams as MessageTypePageQueryDto,
  });

  const onNavigateToCreatePage = () => {
    navigate(paths.system.messageTypeExtendedInformation.create, {
      state: { queryParams, from: pathname },
    });
  };

  const handleRowClick = (data: MessageTypeInfoDto) => {
    navigate(
      getRoute(paths.system.messageTypeExtendedInformation.detail, {
        id: data.resourceId || 0,
      }),
      {
        state: { queryParams, from: pathname },
      }
    );
  };

  const handleSearchChange = (values: TFilterSearchRequest) => {
    const filter = {
      code: values.code === totalOptionValue ? undefined : values.code,
      inUse: convertBooleanString(values.inUse),
    };
    if (isSubObject(queryParams, filter)) {
      refetch();
    } else {
      TableViewActions.changeFilterServer(tableViewDispatch)(filter);
    }
  };

  return (
    <>
      <Header>
        <PageTitle
          breadcrumbs={messageTypeBreadcrumb}
          title="메시지 타입 확장정보 관리"
          isShowBackIcon={false}
        />
        <PageActionsWrapper>
          <Button
            variant="outlined"
            startIcon={<Add />}
            size="large"
            onClick={onNavigateToCreatePage}
          >
            등록하기
          </Button>
        </PageActionsWrapper>
      </Header>

      <PageContentWrapper>
        <FilterPanel
          defaultConditions={state?.queryParams}
          onChangeForm={handleSearchChange}
        />

        <StyledPageContentSection marginTop>
          <TableView<MessageTypeInfoDto>
            tableName="MessageTypeListTable"
            primaryKey="no"
            rows={messageTypeResponse?.content || []}
            selectedRows={tableViewSelectedRows}
            dispatch={tableViewDispatch}
            columnOptions={messageTypeColumnOptions}
            tableConfig={{ ...tableConfig, totalCount: messageTypeResponse?.totalElements || 0 }}
            showOrderNumber
            isLoading={isFetching}
            onRowClick={handleRowClick}
            totalCountTitle="전체"
            showPaging
          />
        </StyledPageContentSection>
      </PageContentWrapper>
    </>
  );
};

export default MessageTypeExInfoManagement;
