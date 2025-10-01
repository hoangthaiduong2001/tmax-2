import { useMemo, useRef } from 'react';

import { IosShare } from '@mui/icons-material';
import { Button } from '@mui/material';

import PageContentWrapper from '@/components/molecules/pageContentWrapper';
import PageTitle from '@/components/molecules/pageTitle';
import Header from '@/components/organisms/header';
import ConfirmModal from '@/components/organisms/modals/ConfirmModal';
import TableView from '@/components/organisms/table/tableView';
import useTableView from '@/components/organisms/table/tableView/hooks/useTable';
import { TableViewActions } from '@/components/organisms/table/tableView/state/action';

import {
  UserLoginHistoryDto,
  UserLoginHistoryPageQueryDto,
  UserLoginHistoryPageQuerySortTypeEnum,
} from '@/apis/generated/data-contracts';
import { useGetUserLoginHistory, userApi } from '@/apis/hooks/user.hooks';
import UserLoginHistorySearchForm from '@/pages/user-manage/EIMS90101P/components/UserLoginHistorySearchForm';
import { loginHistoryColumnOptions, userLoginHistoryBreadcrumbs } from '@/pages/user-manage/EIMS90101P/const';
import { UserLoginHistoryFilterRequest } from '@/pages/user-manage/EIMS90101P/types';
import { convertToFullDateTime } from '@/utils/helpers/date';
import { exportExcel } from '@/utils/helpers/file';
import { isSubObject } from '@/utils/helpers/format';

import { SortDirectionTypes } from '@/constants/table';
import { StyledPageContentSection } from '@/styled/components';
import { IDialogBaseRef } from '@/types/common';
import { IActionConfig } from '@/types/tableReducer';

const UserLoginHistory = () => {
  const confirmModalRef = useRef<IDialogBaseRef>(null);

  const {
    dispatch: tableDispatch,
    queryParams: tableQueryParams,
    tableConfig,
  } = useTableView<UserLoginHistoryDto, UserLoginHistoryFilterRequest>({
    filterDefault: {},
    sortDefault: {
      field: 'loginDate',
      direction: SortDirectionTypes.DESC,
    },
  });

  const {
    data: response,
    isFetching,
    refetch,
  } = useGetUserLoginHistory({
    queryParams: tableQueryParams,
  });

  const loginHistoryList: UserLoginHistoryDto[] = useMemo(() => {
    if (response?.content) {
      return response.content.map((item) => {
        const loginData: UserLoginHistoryDto = {
          ...item,
          loginDate: convertToFullDateTime(item.loginDate || ''),
        };

        return loginData;
      });
    }

    return [];
  }, [response?.content]);

  const onChangeSearchForm = (values: UserLoginHistoryFilterRequest) => {
    if (isSubObject(tableQueryParams, values)) {
      refetch();
    } else {
      TableViewActions.changeFilterServer(tableDispatch)(values);
    }
  };

  const onClickExportExcel = async () => {
    if (!response?.totalElements) {
      return;
    }

    confirmModalRef?.current?.show(async () => {
      const queryParams: UserLoginHistoryPageQueryDto = {
        ...tableQueryParams,
        pageSize: response?.totalElements,
        pageNumber: 1,
        sortKey: tableConfig.sortBy.field,
        sortType:
          tableConfig.sortBy.direction === SortDirectionTypes.ASC
            ? UserLoginHistoryPageQuerySortTypeEnum.ASC
            : UserLoginHistoryPageQuerySortTypeEnum.DESC,
      };

      const allDataResponse = await userApi.getUserLoginHistory({ requestParams: queryParams });
      const list = allDataResponse.content || [];

      const headers = loginHistoryColumnOptions.reduce(
        (acc, cur) => {
          acc[cur.field] = cur.label;
          return acc;
        },
        { no: 'No' }
      );

      const dataExport = list.map((historyItem, index) => {
        const recordItem = {};

        for (const field of Object.keys(headers)) {
          if (field === 'no') {
            recordItem[field] = index + 1;
          } else if (field === 'loginDate') {
            recordItem[field] = convertToFullDateTime(historyItem.loginDate || '');
          } else {
            recordItem[field] = historyItem[field] || '';
          }
        }

        return recordItem;
      });

      exportExcel(dataExport, Object.values(headers), { fileName: 'EIMS_Login_History.xlsx', sheetName: 'History' });
    });
  };

  const actionConfig: IActionConfig = {
    advanceActions: [
      {
        type: 'button',
        renderAs: () => (
          <Button
            size="small"
            color="secondary"
            onClick={onClickExportExcel}
            disabled={!response?.totalElements}
            startIcon={<IosShare fontSize="small" />}
          >
            액셀내보내기
          </Button>
        ),
      },
    ],
  };

  return (
    <>
      <Header>
        <PageTitle
          breadcrumbs={userLoginHistoryBreadcrumbs}
          title="로그인 이력"
          isShowBackIcon={false}
        />
      </Header>

      <PageContentWrapper>
        <UserLoginHistorySearchForm onChange={onChangeSearchForm} />

        <StyledPageContentSection marginTop>
          <TableView<UserLoginHistoryDto>
            tableName="UserLoginHistoryTable"
            primaryKey="resourceId"
            rows={loginHistoryList}
            dispatch={tableDispatch}
            columnOptions={loginHistoryColumnOptions}
            tableConfig={{ ...tableConfig, totalCount: response?.totalElements || 0 }}
            showOrderNumber
            isLoading={isFetching}
            totalCountTitle="전체"
            actions={actionConfig}
            showPaging
          />
        </StyledPageContentSection>
      </PageContentWrapper>

      <ConfirmModal
        size="xs"
        ref={confirmModalRef}
        title=""
      >
        검색결과를 엑셀로 다운로드 받으시겠습니까?
      </ConfirmModal>
    </>
  );
};

export default UserLoginHistory;
