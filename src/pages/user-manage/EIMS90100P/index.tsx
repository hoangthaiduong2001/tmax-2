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

import { UserInfoDto } from '@/apis/generated/data-contracts';
import { useGetAllUser } from '@/apis/hooks/user.hooks';
import UserSearchForm from '@/pages/user-manage/EIMS90100P/components/UserSearchForm';
import { roleEnumToString, userColumnOptions, userListBreadcrumbs } from '@/pages/user-manage/EIMS90100P/const';
import { UserFilterFormType, UserFilterRequest, UserTableDto } from '@/pages/user-manage/EIMS90100P/types';
import { paths } from '@/routes/paths';
import { convertToFullDateTime } from '@/utils/helpers/date';
import { convertBooleanString, isSubObject } from '@/utils/helpers/format';
import { getRoute } from '@/utils/helpers/route';
import useClearLocationState from '@/utils/hooks/useClearLocationState';

import { SortDirectionTypes } from '@/constants/table';
import { PageActionsWrapper, StyledPageContentSection } from '@/styled/components';

const UserManagementPage = () => {
  useClearLocationState();
  const navigate = useNavigate();
  const { pathname, state } = useLocation();

  const {
    dispatch: tableDispatch,
    queryParams,
    tableConfig,
  } = useTableView<UserInfoDto, UserFilterRequest>({
    filterDefault: state?.queryParams || {},
    sortDefault: {
      field: state?.queryParams?.sortKey || 'creationDate',
      direction: state?.queryParams?.sortType ? state?.queryParams?.sortType.toLowerCase() : SortDirectionTypes.DESC,
    },
  });

  const {
    data: userResponse,
    isFetching,
    refetch,
  } = useGetAllUser({
    queryParams,
  });

  const userListTable: UserTableDto[] = useMemo(() => {
    if (userResponse?.content) {
      return userResponse.content.map((user) => {
        const tempUser: UserTableDto = {
          ...user,
          creationDate: convertToFullDateTime(user.creationDate || ''),
          isLocked: user.isLocked ? '잠금' : '-',
          role: roleEnumToString[user.role],
        };
        return tempUser;
      });
    }
    return [];
  }, [userResponse?.content]);

  const onChangeSearchForm = (values: UserFilterFormType) => {
    const filter: UserFilterRequest = {
      ...values,
      isLocked: values.isLocked === 'ALL' ? undefined : convertBooleanString(values.isLocked),
      role: values.role === 'ALL' ? undefined : values.role,
    };
    if (isSubObject(queryParams, filter)) {
      refetch();
    } else {
      TableViewActions.changeFilterServer(tableDispatch)(filter);
    }
  };

  const onNavigateToCreatePage = () => {
    navigate(paths.user.create, {
      state: { queryParams, from: pathname },
    });
  };

  const onViewUserDetail = (user: UserTableDto) => {
    navigate(getRoute(paths.user.detail, { id: user.resourceId || 0 }), {
      state: { queryParams, from: pathname },
    });
  };

  return (
    <>
      <Header>
        <PageTitle
          breadcrumbs={userListBreadcrumbs}
          title="사용자 관리"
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
        <UserSearchForm
          onChange={onChangeSearchForm}
          defaultConditions={state?.queryParams}
        />

        <StyledPageContentSection marginTop>
          <TableView<UserTableDto>
            tableName="UserListTable"
            primaryKey="resourceId"
            rows={userListTable}
            dispatch={tableDispatch}
            columnOptions={userColumnOptions}
            tableConfig={{ ...tableConfig, totalCount: userResponse?.totalElements || 0 }}
            showOrderNumber
            isLoading={isFetching}
            onRowClick={onViewUserDetail}
            totalCountTitle="전체"
            showPaging
          />
        </StyledPageContentSection>
      </PageContentWrapper>
    </>
  );
};

export default UserManagementPage;
