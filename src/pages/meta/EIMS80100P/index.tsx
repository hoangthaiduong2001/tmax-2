import { useLocation, useNavigate } from 'react-router-dom';

import PageContentWrapper from '@/components/molecules/pageContentWrapper';
import PageTitle from '@/components/molecules/pageTitle';
import Header from '@/components/organisms/header';
import TableView from '@/components/organisms/table/tableView';
import useTableView from '@/components/organisms/table/tableView/hooks/useTable';
import { TableViewActions } from '@/components/organisms/table/tableView/state/action';

import { MetaFieldInfoDto } from '@/apis/generated/data-contracts';
import { useGetMetaList } from '@/apis/hooks/meta.hooks';
import MetaSearchForm from '@/pages/meta/EIMS80100P/components/MetaSearchForm';
import { filterDefaultValues, metaColumnOptions, metaListBreadcrumb } from '@/pages/meta/EIMS80100P/const';
import { MetaFilterFormType } from '@/pages/meta/EIMS80100P/types';
import { paths } from '@/routes/paths';
import { Alert } from '@/utils/alert';
import { convertToFullDate, convertToFullDateTime } from '@/utils/helpers/date';
import { getRoute } from '@/utils/helpers/route';

import { SortDirectionTypes } from '@/constants/table';
import { StyledPageContentSection } from '@/styled/components';
import { ITableViewColumnOption } from '@/types/tableView';

const MetaStandardDataSearch = () => {
  const navigate = useNavigate();
  const { state } = useLocation();

  const columnOptions: ITableViewColumnOption<MetaFieldInfoDto>[] = [
    ...metaColumnOptions,
    {
      field: 'approvalDate',
      label: '승인일자',
      sortable: true,
      valueRenderAs(rowData: MetaFieldInfoDto) {
        return <span>{convertToFullDateTime(rowData?.approvalDate || '')}</span>;
      },
    },
  ];

  const {
    dispatch: tableDispatch,
    queryParams,
    tableConfig,
    selectedRows: tableViewSelectedRows,
  } = useTableView<MetaFieldInfoDto, MetaFilterFormType>({
    filterDefault: state?.queryParams || filterDefaultValues,
    sortDefault: {
      field: state?.sortKey || 'approvalDate',
      direction: state?.sortType || SortDirectionTypes.DESC,
    },
  });

  const { data: metaResponse, isFetching } = useGetMetaList({
    queryParams: {
      ...queryParams,
      pageSize: queryParams.pageSize,
      pageNumber: queryParams.pageNumber,
      fromDate: `${convertToFullDate(queryParams.fromDate)}T00:00:00`,
      toDate: `${convertToFullDate(queryParams.toDate)}T23:59:59`,
    },
    onError: (res) => {
      Alert(res.message || 'Something went wrong', 'Severe');
    },
  });

  const onChangeSearchForm = (filterData: MetaFilterFormType) => {
    TableViewActions.changeFilterServer(tableDispatch)(filterData);
  };

  const onViewMetaDetail = (meta: MetaFieldInfoDto) => {
    navigate(
      getRoute(paths.meta.detail, {
        id: meta.resourceId || 0,
      }),
      {
        state: {
          queryParams,
          from: paths.meta.index,
        },
      }
    );
  };

  return (
    <>
      <Header>
        <PageTitle
          breadcrumbs={metaListBreadcrumb}
          title="메타"
          isShowBackIcon={false}
        />
      </Header>

      <PageContentWrapper>
        <MetaSearchForm
          onChange={onChangeSearchForm}
          defaultConditions={queryParams}
        />

        <StyledPageContentSection marginTop>
          <TableView<MetaFieldInfoDto>
            tableName="MetaListTable"
            primaryKey="resourceId"
            rows={metaResponse?.content || []}
            selectedRows={tableViewSelectedRows}
            dispatch={tableDispatch}
            columnOptions={columnOptions}
            tableConfig={{ ...tableConfig, totalCount: metaResponse?.totalElements || 0 }}
            showOrderNumber
            isLoading={isFetching}
            onRowClick={onViewMetaDetail}
            totalCountTitle="전체"
            showPaging
          />
        </StyledPageContentSection>
      </PageContentWrapper>
    </>
  );
};

export default MetaStandardDataSearch;
