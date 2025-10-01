import { useLocation, useNavigate } from 'react-router-dom';

import { Add } from '@mui/icons-material';
import { Button } from '@mui/material';

import PageContentWrapper from '@/components/molecules/pageContentWrapper';
import PageTitle from '@/components/molecules/pageTitle';
import Header from '@/components/organisms/header';
import TableView from '@/components/organisms/table/tableView';
import useTableView from '@/components/organisms/table/tableView/hooks/useTable';
import { TableViewActions } from '@/components/organisms/table/tableView/state/action';

import { ExtensionPropertyInfoDto, ExtensionPropertyPageQueryDto } from '@/apis/generated/data-contracts';
import { useGetExtensionPropertyList } from '@/apis/hooks/extensionProperty.hooks';
import FilterPanel from '@/pages/system-management/EIMS95102P/components/FilterPanel';
import { breadcrumbs, columnOptions } from '@/pages/system-management/EIMS95102P/constants';
import { TFilterSearchRequest } from '@/pages/system-management/EIMS95102P/types';
import { paths } from '@/routes/paths';
import { isSubObject } from '@/utils/helpers/format';
import { getRoute } from '@/utils/helpers/route';
import useClearLocationState from '@/utils/hooks/useClearLocationState';

import { allDropdownOptions } from '@/constants/common';
import { SortDirectionTypes } from '@/constants/table';
import { PageActionsWrapper, StyledPageContentSection } from '@/styled/components';

const ExInfoManagement = () => {
  useClearLocationState();
  const navigate = useNavigate();
  const { pathname, state } = useLocation();

  const {
    dispatch: tableViewDispatch,
    selectedRows: tableViewSelectedRows,
    queryParams,
    tableConfig,
  } = useTableView<ExtensionPropertyInfoDto, ExtensionPropertyPageQueryDto>({
    filterDefault: state?.queryParams || {},
    sortDefault: {
      field: state?.queryParams?.sortKey || 'creationDate',
      direction: state?.queryParams?.sortType ? state?.queryParams?.sortType.toLowerCase() : SortDirectionTypes.DESC,
    },
  });

  const {
    data: exInfoResponse,
    isFetching,
    refetch,
  } = useGetExtensionPropertyList({
    queryParams: queryParams,
  });

  const onNavigateToCreatePage = () => {
    navigate(paths.system.extendedInformation.create, {
      state: { queryParams, from: pathname },
    });
  };

  const handleRowClick = (rowData: ExtensionPropertyInfoDto) => {
    navigate(getRoute(paths.system.extendedInformation.detail, { id: rowData.resourceId }), {
      state: { queryParams, from: pathname },
    });
  };

  const handleSearchChange = (values: TFilterSearchRequest) => {
    const { handlingType, interfaceType, responseType, resourceType } = values;
    const filter = {
      handlingType: handlingType === allDropdownOptions.value ? undefined : handlingType,
      interfaceType: interfaceType === allDropdownOptions.value ? undefined : interfaceType,
      responseType: responseType === allDropdownOptions.value ? undefined : responseType,
      resourceType: resourceType === allDropdownOptions.value ? undefined : resourceType,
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
          breadcrumbs={breadcrumbs}
          title="확장정보 관리"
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
          <TableView<ExtensionPropertyInfoDto>
            tableName="exInfoTable"
            primaryKey="resourceType"
            rows={exInfoResponse?.content || []}
            selectedRows={tableViewSelectedRows}
            dispatch={tableViewDispatch}
            columnOptions={columnOptions}
            tableConfig={{ ...tableConfig, totalCount: exInfoResponse?.totalElements || 0 }}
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

export default ExInfoManagement;
