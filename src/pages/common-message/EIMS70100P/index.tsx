import { useNavigate } from 'react-router-dom';

import { Add } from '@mui/icons-material';
import { Button } from '@mui/material';

import PageContentWrapper from '@/components/molecules/pageContentWrapper';
import PageTitle from '@/components/molecules/pageTitle';
import Header from '@/components/organisms/header';
import TableView from '@/components/organisms/table/tableView';
import useTableView from '@/components/organisms/table/tableView/hooks/useTable';
import { TableViewActions } from '@/components/organisms/table/tableView/state/action';

import { MessageInfoDto, MessageInfoStateEnum, StatesEnum, TypeEnum } from '@/apis/generated/data-contracts';
import { useGetMessageList } from '@/apis/hooks/message.hooks';
import FilterPanel from '@/pages/common-message/EIMS70100P/components/FilterPanel';
import { breadcrumbs, columnViewOptions, filterDefaultValues } from '@/pages/common-message/EIMS70100P/constants';
import { TMessageFilterFormType } from '@/pages/common-message/EIMS70100P/types';
import { paths } from '@/routes/paths';
import { Alert } from '@/utils/alert';
import { convertToFullDateTime } from '@/utils/helpers/date';

import { allDropdownOptions } from '@/constants/common';
import { SortDirectionTypes } from '@/constants/table';
import { PageActionsWrapper, StyledPageContentSection } from '@/styled/components';
import { ITableViewColumnOption } from '@/types/tableView';

const CommonMessageSearch = () => {
  const navigate = useNavigate();

  const columnOptions: ITableViewColumnOption<MessageInfoDto>[] = [
    ...columnViewOptions,
    {
      field: 'creationDate',
      label: '작성일',
      width: 125,
      sortable: true,
      valueRenderAs(rowData: MessageInfoDto) {
        return <span>{convertToFullDateTime(rowData?.creationDate || '')}</span>;
      },
    },
  ];

  const {
    dispatch: tableViewDispatch,
    queryParams,
    tableConfig,
    selectedRows: tableViewSelectedRows,
  } = useTableView<MessageInfoDto, TMessageFilterFormType>({
    sortDefault: {
      field: 'creationDate',
      direction: SortDirectionTypes.DESC,
    },
    filterDefault: filterDefaultValues,
  });

  const { data: messageResponse, isFetching } = useGetMessageList({
    queryParams: {
      ...queryParams,
      states: queryParams.states?.filter((state) => Object.values(StatesEnum).includes(state)),
      type: TypeEnum.COMMON,
      formats: queryParams.format === allDropdownOptions.value ? undefined : [queryParams.format],
      pageSize: queryParams.pageSize,
      pageNumber: queryParams.pageNumber,
    },
    onError: (res) => {
      Alert(res.message || 'Something went wrong', 'Severe');
    },
  });

  const onNavigateToCreatePage = () => {
    navigate(paths.commonMessage.create);
  };

  const onChangeSearchForm = (filterData: TMessageFilterFormType) => {
    TableViewActions.changeFilterServer(tableViewDispatch)(filterData);
  };

  const handleRowClick = (rowData: MessageInfoDto) => {
    switch (rowData.state) {
      case MessageInfoStateEnum.SAVED:
        return navigate(`/common-message/${rowData.resourceId}/edit`);
      case MessageInfoStateEnum.REGISTERED:
        return navigate(`/common-message/${rowData.resourceId}`);
      default:
        return;
    }
  };

  return (
    <>
      <Header>
        <PageTitle
          breadcrumbs={breadcrumbs}
          title="공통메시지 관리"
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
        <FilterPanel onChange={onChangeSearchForm} />

        <StyledPageContentSection marginTop>
          <TableView<MessageInfoDto>
            tableName="commonMessageTable"
            primaryKey="resourceId"
            rows={messageResponse?.content || []}
            selectedRows={tableViewSelectedRows}
            dispatch={tableViewDispatch}
            columnOptions={columnOptions}
            tableConfig={{ ...tableConfig, totalCount: messageResponse?.totalElements || 0 }}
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

export default CommonMessageSearch;
