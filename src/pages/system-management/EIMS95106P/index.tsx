import { useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { Add } from '@mui/icons-material';
import { Button } from '@mui/material';

import PageContentWrapper from '@/components/molecules/pageContentWrapper';
import PageTitle from '@/components/molecules/pageTitle';
import Header from '@/components/organisms/header';
import TableView from '@/components/organisms/table/tableView';
import useTableView from '@/components/organisms/table/tableView/hooks/useTable';
import { TableViewActions } from '@/components/organisms/table/tableView/state/action';

import { DeploySystemInfoDto } from '@/apis/generated/data-contracts';
import { useGetAllDeploySystemList } from '@/apis/hooks/deploy.hooks';
import DeploySearchForm from '@/pages/system-management/EIMS95106P/components/DeployManageSearchForm';
import {
  deployManageBreadcrumb,
  filterDefaultValues,
  templateColumnOptions,
} from '@/pages/system-management/EIMS95106P/const';
import {
  DeployManagerFilterRequest,
  DeployManagerFormType,
  DeploySystemTableDto,
} from '@/pages/system-management/EIMS95106P/types';
import { paths } from '@/routes/paths';
import { Alert } from '@/utils/alert';
import { convertBooleanString, isSubObject } from '@/utils/helpers/format';
import { getRoute } from '@/utils/helpers/route';
import useClearLocationState from '@/utils/hooks/useClearLocationState';

import { SortDirectionTypes } from '@/constants/table';
import { PageActionsWrapper, StyledPageContentSection } from '@/styled/components';

const DeploySystemManagement = () => {
  useClearLocationState();
  const navigate = useNavigate();
  const { pathname, state } = useLocation();

  const {
    dispatch: tableDispatch,
    queryParams,
    tableConfig,
  } = useTableView<DeploySystemInfoDto>({
    filterDefault: state?.queryParams || filterDefaultValues,
    sortDefault: {
      field: state?.queryParams?.sortKey || 'creationDate',
      direction: state?.queryParams?.sortType ? state?.queryParams?.sortType.toLowerCase() : SortDirectionTypes.DESC,
    },
  });

  // get data
  const {
    data: deployResponse,
    isFetching,
    refetch,
  } = useGetAllDeploySystemList({
    queryParams,
    onError: (res) => {
      Alert(res.message || 'Something went wrong', 'Severe');
    },
  });

  const deploySeverListTable: DeploySystemTableDto[] = useMemo(() => {
    if (deployResponse?.content) {
      return deployResponse.content.map((deploy) => {
        const tempDeploy: DeploySystemTableDto = {
          ...deploy,
        };
        return tempDeploy;
      });
    }
    return [];
  }, [deployResponse?.content]);

  const onChangeSearchForm = (values: DeployManagerFormType) => {
    const filter: DeployManagerFilterRequest = {
      ...values,
      inUse: convertBooleanString(values.inUse),
      types: values.types ? values.types : undefined,
    };

    if (isSubObject(queryParams, filter)) {
      refetch();
      return;
    }

    TableViewActions.changeFilterServer(tableDispatch)(filter);
  };

  const onNavigateToCreatePage = () => {
    navigate(paths.system.deploySystem.create, {
      state: { queryParams, from: pathname },
    });
  };

  const onViewDetail = (data: DeploySystemTableDto) => {
    if (data.resourceId) {
      navigate(getRoute(paths.system.deploySystem.detail, { id: data.resourceId }), {
        state: { queryParams, from: pathname },
      });
    }
  };

  return (
    <>
      <Header>
        <PageTitle
          breadcrumbs={deployManageBreadcrumb}
          title="배포 시스템 관리"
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
        <DeploySearchForm
          onChange={onChangeSearchForm}
          defaultConditions={state?.queryParams}
        />

        {/* Table */}
        <StyledPageContentSection marginTop>
          <TableView<DeploySystemTableDto>
            tableName="DeploySystemManageList"
            primaryKey="resourceId"
            rows={deploySeverListTable}
            dispatch={tableDispatch}
            columnOptions={templateColumnOptions}
            tableConfig={{ ...tableConfig, totalCount: deployResponse?.totalElements || 0 }}
            showOrderNumber
            isLoading={isFetching}
            onRowClick={onViewDetail}
            totalCountTitle="전체"
            showPaging
          />
        </StyledPageContentSection>
      </PageContentWrapper>
    </>
  );
};

export default DeploySystemManagement;
