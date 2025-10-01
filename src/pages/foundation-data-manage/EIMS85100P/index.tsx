import { useMemo, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { Add } from '@mui/icons-material';
import { Button } from '@mui/material';

import PageTitle from '@/components/molecules/pageTitle';
import Header from '@/components/organisms/header';
import TableView from '@/components/organisms/table/tableView';
import useTableView from '@/components/organisms/table/tableView/hooks/useTable';
import { TableViewActions } from '@/components/organisms/table/tableView/state/action';

import { StatesEnum, TypeEnum } from '@/apis/generated/data-contracts';
import { useGetMessageList } from '@/apis/hooks/message.hooks';
import CmHeaderMessageSearchForm from '@/pages/foundation-data-manage/EIMS85100P/components/CmHeaderMessageSearchForm';
import {
  cmHeaderMessageListBreadcrumbs,
  CommonHeaderMessageColumnOptions,
  EInUse,
  progressStatusOptions,
} from '@/pages/foundation-data-manage/EIMS85100P/const';
import {
  CmHeaderMessageFilterFormType,
  CommonHeaderMessageRequest,
  CommonHeaderMessageTableDto,
  EStates,
} from '@/pages/foundation-data-manage/EIMS85100P/types';
import { paths } from '@/routes/paths';
import { Alert } from '@/utils/alert';
import { convertToFullDateTime } from '@/utils/helpers/date';
import { isSubObject } from '@/utils/helpers/format';
import useClearLocationState from '@/utils/hooks/useClearLocationState';

import { allDropdownOptions } from '@/constants/common';
import { SortDirectionTypes } from '@/constants/table';
import { PageActionsWrapper, PageContentWrapper, StyledPageContentSection } from '@/styled/components';

const CommonHeaderMessageManagement = () => {
  useClearLocationState();
  const navigate = useNavigate();
  const { pathname, state } = useLocation();
  const agencyCodeNameRef = useRef<string>('');

  const {
    dispatch: tableDispatch,
    queryParams,
    tableConfig,
  } = useTableView<CommonHeaderMessageTableDto, CommonHeaderMessageRequest>({
    filterDefault: state?.newQueryParams || {
      type: TypeEnum.HEADER,
      pageNumber: 1,
      pageSize: 10,
      inUse: true,
    },
    sortDefault: {
      field: state?.newQueryParams?.sortKey || 'creationDate',
      direction: state?.newQueryParams?.sortType
        ? state?.newQueryParams?.sortType.toLowerCase()
        : SortDirectionTypes.DESC,
    },
  });

  const { data, isFetching, refetch } = useGetMessageList({
    queryParams,
    onError: (res) => {
      Alert(res.message || 'Something went wrong', 'Severe');
    },
  });

  const CommonHeaderMessageListTable: CommonHeaderMessageTableDto[] = useMemo(() => {
    if (data?.content) {
      return data.content.map((el) => {
        const res: CommonHeaderMessageTableDto = {
          ...el,
          state: el.state ? EStates[el.state] : '',
          creationDate: convertToFullDateTime(el.creationDate || ''),
          inUse: EInUse[el.inUse?.toString() ?? 'none'],
        };
        return res;
      });
    }
    return [];
  }, [data?.content]);

  const onChangeSearchForm = (values: CmHeaderMessageFilterFormType) => {
    const { externalAgencyCode, interfaceType, dropdownName, dropdownValue, ...other } = values;

    agencyCodeNameRef.current = externalAgencyCode?.name;

    const filter: CommonHeaderMessageRequest = {
      ...other,
      [dropdownName]: dropdownValue,
      states: other?.states?.includes('all' as StatesEnum)
        ? (progressStatusOptions.slice(1).map((el) => el.value) as StatesEnum[])
        : other?.states,
      interfaceType: interfaceType !== allDropdownOptions.value ? interfaceType : '',
      externalAgencyCode: externalAgencyCode?.code || '',
      type: TypeEnum.HEADER,
    };

    if (isSubObject(queryParams, filter)) {
      refetch();
    } else {
      TableViewActions.changeFilterServer(tableDispatch)(filter);
    }
  };

  const onClickToDetail = (row: CommonHeaderMessageTableDto) => {
    const newQueryParams = { ...queryParams, agencyCodeName: agencyCodeNameRef.current };

    if ((row.state as string) === EStates.SAVED) {
      navigate(paths.basicInformation.commonHeaderMessage.edit.replace(':id', `${row.resourceId}`), {
        state: { newQueryParams, from: pathname },
      });
    } else {
      navigate(paths.basicInformation.commonHeaderMessage.detail.replace(':id', `${row.resourceId}`), {
        state: { newQueryParams, from: pathname },
      });
    }
  };

  const onClickToCreate = () => {
    const newQueryParams = { ...queryParams, agencyCodeName: agencyCodeNameRef.current };
    navigate(paths.basicInformation.commonHeaderMessage.create, {
      state: { newQueryParams, from: pathname },
    });
  };

  return (
    <>
      <Header>
        <PageTitle
          breadcrumbs={cmHeaderMessageListBreadcrumbs}
          title="공통헤더 메시지 관리"
          isShowBackIcon={false}
        />
        <PageActionsWrapper>
          <Button
            variant="outlined"
            startIcon={<Add />}
            size="large"
            onClick={onClickToCreate}
          >
            등록하기
          </Button>
        </PageActionsWrapper>
      </Header>

      <PageContentWrapper>
        <CmHeaderMessageSearchForm
          onChange={onChangeSearchForm}
          defaultConditions={state?.newQueryParams}
        />
        <StyledPageContentSection marginTop>
          <TableView<CommonHeaderMessageTableDto>
            tableName="CommonHeaderMessageListTable"
            primaryKey="resourceId"
            rows={CommonHeaderMessageListTable}
            dispatch={tableDispatch}
            columnOptions={CommonHeaderMessageColumnOptions}
            tableConfig={{ ...tableConfig, totalCount: data?.totalElements || 0 }}
            showOrderNumber
            isLoading={isFetching}
            onRowClick={(row) => onClickToDetail(row)}
            totalCountTitle="전체"
            showPaging
          />
        </StyledPageContentSection>
      </PageContentWrapper>
    </>
  );
};

export default CommonHeaderMessageManagement;
