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

import { CommonCodeInfoDto } from '@/apis/generated/data-contracts';
import { useGetCommonCodeList } from '@/apis/hooks/commonCode.hooks';
import CommonCodeSearchForm from '@/pages/foundation-data-manage/EIMS95101P/components/CommonCodeSearchFom';
import {
  commonCodeColumnOptions,
  commonCodeManagementBreadcrumbs,
} from '@/pages/foundation-data-manage/EIMS95101P/constants';
import {
  CommonCodeTableDto,
  CommonFilterRequest,
  SearchFormType,
} from '@/pages/foundation-data-manage/EIMS95101P/type';
import { paths } from '@/routes/paths';
import { Alert } from '@/utils/alert';
import { convertToFullDateTime } from '@/utils/helpers/date';
import { isSubObject } from '@/utils/helpers/format';
import { getRoute } from '@/utils/helpers/route';
import useClearLocationState from '@/utils/hooks/useClearLocationState';

import { SortDirectionTypes } from '@/constants/table';
import { PageActionsWrapper, StyledPageContentSection } from '@/styled/components';

const CommonCodeManagement = () => {
  useClearLocationState();
  const navigate = useNavigate();
  const { pathname, state } = useLocation();

  const {
    dispatch: tableDispatch,
    queryParams,
    tableConfig,
  } = useTableView<CommonCodeInfoDto, CommonFilterRequest>({
    filterDefault: state?.queryParams || { inUse: true },
    sortDefault: {
      field: state?.queryParams?.sortKey || 'creationDate',
      direction: state?.queryParams?.sortType ? state?.queryParams?.sortType.toLowerCase() : SortDirectionTypes.DESC,
    },
  });

  const {
    data: commonCodeResponse,
    isFetching,
    refetch,
  } = useGetCommonCodeList({
    queryParams,
    onError: (res) => {
      Alert(res.message || 'Something went wrong', 'Severe');
    },
  });

  const onSearch = (values: SearchFormType) => {
    if (isSubObject(queryParams, values)) {
      refetch();
    } else {
      TableViewActions.changeFilterServer(tableDispatch)(values);
    }
  };

  const onNavigateCreateCommonCodePage = () => {
    navigate(paths.basicInformation.commonCode.create, {
      state: { queryParams, from: pathname },
    });
  };

  const onViewCommonCodeDetail = (data: CommonCodeTableDto) => {
    if (data.resourceId) {
      navigate(getRoute(paths.basicInformation.commonCode.detail, { id: data.resourceId }), {
        state: { queryParams, from: pathname },
      });
    }
  };

  const commonCodeListTable: CommonCodeTableDto[] = useMemo(() => {
    if (commonCodeResponse?.content) {
      return commonCodeResponse.content.map((commonCode) => {
        const tempCommonCode: CommonCodeTableDto = {
          ...commonCode,
          creationDate: convertToFullDateTime(commonCode.creationDate || ''),
        };
        return tempCommonCode;
      });
    }
    return [];
  }, [commonCodeResponse?.content]);

  return (
    <>
      <Header>
        <PageTitle
          breadcrumbs={commonCodeManagementBreadcrumbs}
          title="공통 코드 관리"
          isShowBackIcon={false}
        />
        <PageActionsWrapper>
          <Button
            startIcon={<Add />}
            size="large"
            onClick={onNavigateCreateCommonCodePage}
            variant="outlined"
          >
            등록하기
          </Button>
        </PageActionsWrapper>
      </Header>

      <PageContentWrapper>
        <CommonCodeSearchForm
          onSubmitForm={onSearch}
          defaultConditions={state?.queryParams}
        />

        <StyledPageContentSection marginTop>
          <TableView<CommonCodeTableDto>
            tableName="CommonCodeListTable"
            primaryKey="resourceId"
            rows={commonCodeListTable}
            dispatch={tableDispatch}
            columnOptions={commonCodeColumnOptions}
            tableConfig={{ ...tableConfig, totalCount: commonCodeResponse?.totalElements || 0 }}
            showOrderNumber
            isLoading={isFetching}
            totalCountTitle="전체"
            onRowClick={onViewCommonCodeDetail}
            showPaging
          />
        </StyledPageContentSection>
      </PageContentWrapper>
    </>
  );
};

export default CommonCodeManagement;
