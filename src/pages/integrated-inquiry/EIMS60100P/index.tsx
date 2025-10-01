import { useEffect, useMemo, useRef, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useLocation, useNavigate } from 'react-router-dom';

import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import { Divider, Stack } from '@mui/material';
import dayjs from 'dayjs';

import PageTitle from '@/components/molecules/pageTitle';
import Header from '@/components/organisms/header';
import ApprovalInquiry from '@/components/organisms/modals/EIMS30117M';
import ApprovalInquiryRejected from '@/components/organisms/modals/EIMS30118M';
import DeployDetailModal from '@/components/organisms/modals/EIMS30124M';
import TableView from '@/components/organisms/table/tableView';
import useTableView from '@/components/organisms/table/tableView/hooks/useTable';
import { TableViewActions } from '@/components/organisms/table/tableView/state/action';

import {
  GetInterfaceDefinitionListParamsDto,
  GetMessageListPageParamsDto,
  InterfaceDefinitionInfoDto,
  InterfaceDefinitionInfoStateEnum,
  MessageInfoDto,
  MessageInfoStateEnum,
  StateListEnum,
  TypeEnum,
  UserPageQuerySortTypeEnum,
  UserRoleEnum,
} from '@/apis/generated/data-contracts';
import { useGetInterfaceList } from '@/apis/hooks/interface.hooks';
import { useGetMessageList } from '@/apis/hooks/message.hooks';
import { useGetUserWorkStatus } from '@/apis/hooks/user.hooks';
import SearchForm from '@/pages/integrated-inquiry/EIMS60100P/components/SearchForm';
import {
  defaultQueryParam,
  defaultViewingPeriod,
  divisionTypeOptions,
  EDivisionTypes,
  integratedBreadcrumb,
  interfaceColumnOptions as interfaceColumnOptionsBase,
  interfaceFilterDefaultValues,
  messageColumnOptionsBase,
  messageFilterDefaultValues,
  stateDefaultValuesList,
  stateInterfaceOptions,
  stateMessageOptions,
  totalOptionValue,
} from '@/pages/integrated-inquiry/EIMS60100P/const';
import { BoldTypography, NumberStyled, SummaryWrapper } from '@/pages/integrated-inquiry/EIMS60100P/styled';
import { SearchParamsModel, SearchParamsType } from '@/pages/integrated-inquiry/EIMS60100P/types';
import { customStateColumnOptionInterface } from '@/pages/integrated-inquiry/EIMS60100P/utils';
import { paths } from '@/routes/paths';
import { Alert } from '@/utils/alert';
import { convertToDateTimeRequest, convertToFullDate } from '@/utils/helpers/date';
import { convertBooleanString, isSubObject } from '@/utils/helpers/format';
import { getRoute } from '@/utils/helpers/route';
import { useAuth } from '@/utils/hooks/useAuth';
import useClearLocationState from '@/utils/hooks/useClearLocationState';
import { useGetOptionsByCommonCode } from '@/utils/hooks/useGetOptionsByCommonCode';

import { BooleanString } from '@/constants/enum';
import { SortDirectionTypes } from '@/constants/table';
import { PageContentWrapper, StyledPageContentSection } from '@/styled/components';
import { ECommonCodeByCode, IDialogBaseRef } from '@/types/common';

const resolverSearchParams = classValidatorResolver(SearchParamsModel);

const MyJobStatusSearch = () => {
  useClearLocationState();
  const navigate = useNavigate();
  const { pathname, state } = useLocation();

  const { user } = useAuth();
  const [divisionType, setDivisionType] = useState(divisionTypeOptions[0].value);
  const [dateRange, setDateRange] = useState({
    from: defaultViewingPeriod.from,
    to: defaultViewingPeriod.to,
    periodType: defaultViewingPeriod.periodType,
  });

  const isUser = user?.role === UserRoleEnum.ROLE_NORMAL;

  const defaultQueryParamsValue = divisionTypeOptions[0]
    ? {
        ...interfaceFilterDefaultValues,
        cond: isUser ? 'interfaceId' : 'creator',
      }
    : {
        ...messageFilterDefaultValues,
        cond: isUser ? 'messageId' : 'creator',
      };

  const [deployResourceId, setDeployResourceId] = useState<number>(0);
  const deployErrorDetailModalRef = useRef<IDialogBaseRef>(null);
  const approvalInquiryModalRef = useRef<IDialogBaseRef>(null);
  const approvalInquiryRejectedModalRef = useRef<IDialogBaseRef>(null);

  const generateInterfaceColumnOptions = () => {
    const columnOptionsInterface = customStateColumnOptionInterface(
      user,
      setDeployResourceId,
      interfaceColumnOptionsBase,
      deployErrorDetailModalRef,
      approvalInquiryRejectedModalRef,
      approvalInquiryModalRef
    );

    const idx = columnOptionsInterface.findIndex((item) => item.field === 'creator');
    if (user?.role === UserRoleEnum.ROLE_NORMAL && idx > -1) {
      columnOptionsInterface.splice(idx, 1);
    }

    return columnOptionsInterface;
  };

  const generateMessageColumnOptions = () => {
    const idx = messageColumnOptionsBase.findIndex((item) => item.field === 'creator');
    if (user?.role === UserRoleEnum.ROLE_NORMAL && idx > -1) {
      messageColumnOptionsBase.splice(idx, 1);
    }
    return messageColumnOptionsBase;
  };

  const interfaceColumnOptions = useMemo(generateInterfaceColumnOptions, [interfaceColumnOptionsBase]);

  const messageColumnOptions = useMemo(generateMessageColumnOptions, [messageColumnOptionsBase]);

  const {
    dispatch: tableDispatch,
    queryParams: tableFilter,
    tableConfig,
  } = useTableView({
    filterDefault: ({ ...defaultQueryParamsValue, ...state?.queryParams } as SearchParamsType) || {
      ...defaultQueryParamsValue,
      ...dateRange,
    },
    sortDefault: {
      field: state?.queryParams?.sortKey || 'creationDate',
      direction: state?.queryParams?.sortType ? state?.queryParams?.sortType.toLowerCase() : SortDirectionTypes.DESC,
    },
  });

  const queryParams: GetMessageListPageParamsDto | GetInterfaceDefinitionListParamsDto = useMemo(() => {
    const paramsTable = {
      pageNumber: tableFilter.pageNumber,
      pageSize: tableFilter.pageSize,
      sortKey: tableFilter.sortKey,
    };
    const isApprovalDate = tableFilter.periodType === 'approvalDate';
    const dateFrom = isApprovalDate ? 'approvalDateFrom' : 'from';
    const dateTo = isApprovalDate ? 'approvalDateTo' : 'to';

    if (tableFilter.type === EDivisionTypes.INTERFACE) {
      return {
        ...paramsTable,
        sortType: tableFilter.sortType,
        [tableFilter.cond]: tableFilter.condVal,
        interfaceType: tableFilter.cat === totalOptionValue ? '' : tableFilter.cat,
        sourceSystemCodeList: tableFilter.sscl !== '' ? [tableFilter.sscl] : [],
        targetSystemCodeList: tableFilter.tscl !== '' ? [tableFilter.tscl] : [],
        handlingType: tableFilter.hdlType === totalOptionValue ? '' : tableFilter.hdlType,
        responseType: tableFilter.resType === totalOptionValue ? '' : tableFilter.resType,
        stateList: tableFilter.states.includes(totalOptionValue) ? [] : tableFilter.states,
        ...(tableFilter.from ? { [dateFrom]: convertToDateTimeRequest(tableFilter.from, true) } : {}),
        ...(tableFilter.to ? { [dateTo]: convertToDateTimeRequest(tableFilter.to, false) } : {}),
      } as GetInterfaceDefinitionListParamsDto;
    }

    if (tableFilter.type === EDivisionTypes.MESSAGE) {
      return {
        ...paramsTable,
        sortType: tableFilter.sortType,
        [tableFilter.cond]: tableFilter.condVal,
        businessSystemCode: tableFilter.sscl,
        states: tableFilter.states.includes(totalOptionValue) ? [] : [...tableFilter.states],
        formats: tableFilter.msgType.includes(totalOptionValue) ? [] : [...tableFilter.msgType],
        inUse: tableFilter.inUse,
        ...(tableFilter.from ? { [dateFrom]: convertToDateTimeRequest(tableFilter.from, true) } : {}),
        ...(tableFilter.to ? { [dateTo]: convertToDateTimeRequest(tableFilter.to, false) } : {}),
      } as GetMessageListPageParamsDto;
    }

    return paramsTable;
  }, [tableFilter]);

  const tableUseForm = useForm<SearchParamsModel>({
    values: defaultQueryParamsValue,
    resolver: resolverSearchParams,
  });

  const {
    data: interfaceData,
    isFetching: interfaceFetching,
    refetch: refetchInterfaceData,
  } = useGetInterfaceList({
    queryParams: {
      ...queryParams,
      ...(user?.role === UserRoleEnum.ROLE_NORMAL ? { creator: user?.name } : {}),
      ...(user?.role === UserRoleEnum.ROLE_APPROVAL_MANAGER ? { approver: user?.name } : {}),
    } as GetInterfaceDefinitionListParamsDto,

    onError: (res) => {
      Alert(res.message || 'Something went wrong', 'Severe');
    },
    enabled: divisionType === EDivisionTypes.INTERFACE,
  });

  const { data: messageData, refetch: refetchMessageData } = useGetMessageList({
    queryParams: {
      ...queryParams,
      inUse: convertBooleanString(String((queryParams as GetMessageListPageParamsDto)?.inUse)),
      ...(user?.role === UserRoleEnum.ROLE_NORMAL ? { creator: user?.name } : {}),
      type: TypeEnum.BODY,
    } as GetMessageListPageParamsDto,
    onError: (res) => {
      Alert(res.message || 'Something went wrong', 'Severe');
    },
    enabled: divisionType === EDivisionTypes.MESSAGE,
  });

  const { data: userWorkStatus } = useGetUserWorkStatus({
    onError: (res) => {
      Alert(res.message || 'Something went wrong', 'Severe');
    },
  });

  const useCommonCodeOptions = (code: ECommonCodeByCode) => {
    return useGetOptionsByCommonCode({ code, hasAllOption: true, upperCaseLabel: true });
  };
  const messageTypeOptions = useCommonCodeOptions(ECommonCodeByCode.MESSAGE_TYPE);

  const handleSearchAndReset = (updatedParams: SearchParamsType) => {
    handleSearchChange(updatedParams);
    tableUseForm.reset(updatedParams);
  };

  const handleClickNumberTotal = (type: string, state?: StateListEnum[]) => {
    let totalOptionsParams: SearchParamsType = {
      ...defaultQueryParam,
      type,
      from: convertToFullDate('1900-01-01'),
      to: convertToFullDate(dayjs()),
      periodType: defaultViewingPeriod.periodType,
      cond: isUser ? (type === divisionTypeOptions[0].value ? 'interfaceId' : 'messageId') : 'creator',
    };

    if (state) {
      totalOptionsParams.states = state;
    } else {
      totalOptionsParams.states =
        type === divisionTypeOptions[0].value ? stateDefaultValuesList.interface : stateDefaultValuesList.message;

      totalOptionsParams =
        type === divisionTypeOptions[0].value
          ? { ...totalOptionsParams }
          : { ...totalOptionsParams, msgType: messageTypeOptions.map((item) => item.value) };
    }
    handleSearchAndReset(totalOptionsParams);
  };

  const handleSearchChange = (values: SearchParamsType) => {
    setDivisionType(values.type);
    values.pageNumber = Number(tableFilter.pageNumber);
    values.pageSize = Number(tableFilter.pageSize);
    setDateRange({ from: values.from, to: values.to, periodType: values.periodType });

    if (
      isSubObject(tableFilter, {
        ...values,
        sortType: values.sortType === 'asc' ? UserPageQuerySortTypeEnum.ASC : UserPageQuerySortTypeEnum.DESC,
        states: values.states.includes(totalOptionValue) ? [] : values.states,
        msgType: values?.msgType?.includes(totalOptionValue) ? [] : values.msgType,
      })
    ) {
      values.type === divisionTypeOptions[1].value ? refetchMessageData() : refetchInterfaceData();
      return;
    }
    TableViewActions.changeFilterServer(tableDispatch)({
      ...tableFilter,
      ...values,
      states: values.states.includes(totalOptionValue) ? [] : values.states.sort(),
      msgType: values.msgType?.includes(totalOptionValue) ? [] : values.msgType?.sort(),
    });
  };

  const initCacheSearchParamsToForm = (queryParams: SearchParamsType) => {
    const division = queryParams.type || EDivisionTypes.INTERFACE;
    setDivisionType(division);
    if (division === EDivisionTypes.INTERFACE) {
      const { from, to, states, cond, condVal, sscl, cat, tscl, hdlType, resType, periodType } = queryParams;
      const allStatesValue = stateInterfaceOptions.map((option) => option.value);

      setDateRange({
        from: from ? convertToFullDate(from as string) : defaultViewingPeriod.from,
        to: to ? convertToFullDate(to as string) : defaultViewingPeriod.to,
        periodType: periodType || defaultViewingPeriod.periodType,
      });

      tableUseForm.reset({
        states: states?.length ? states : allStatesValue,
        cond: cond || defaultQueryParam.cond,
        condVal: condVal || defaultQueryParam.condVal,
        type: division,
        sscl: sscl || '',
        cat: cat || totalOptionValue,
        tscl: tscl || '',
        hdlType: hdlType || totalOptionValue,
        resType: resType || totalOptionValue,
      });
    } else {
      const { from, to, inUse, states, cond, condVal, sscl, msgType, periodType } = queryParams;
      const allStatesValue = stateMessageOptions.map((option) => option.value);

      setDateRange({
        from: from ? convertToFullDate(from as string) : defaultViewingPeriod.from,
        to: to ? convertToFullDate(to as string) : defaultViewingPeriod.to,
        periodType: periodType || defaultViewingPeriod.periodType,
      });

      tableUseForm.reset({
        states: states?.length ? states : allStatesValue,
        cond: cond || defaultQueryParam.cond,
        condVal: condVal || defaultQueryParam.condVal,
        type: division,
        msgType: msgType || [],
        sscl: sscl || '',
        inUse: inUse || BooleanString.TRUE,
      });
    }
  };

  useEffect(() => {
    if (state?.queryParams) {
      initCacheSearchParamsToForm(state.queryParams);
    }
  }, []);

  return (
    <FormProvider {...tableUseForm}>
      <Header>
        <PageTitle
          breadcrumbs={integratedBreadcrumb}
          title="통합조회"
          isShowBackIcon={false}
        />
      </Header>

      <PageContentWrapper>
        {user?.role === UserRoleEnum.ROLE_APPROVAL_MANAGER ? (
          <SummaryWrapper>
            <BoldTypography>결재 현황</BoldTypography>
            <Stack
              divider={
                <Divider
                  orientation="vertical"
                  flexItem
                  sx={{ margin: '0 30px' }}
                />
              }
            >
              <BoldTypography>
                결재대기 총
                <NumberStyled
                  sx={{ color: (theme) => theme.palette.blue[500], cursor: 'pointer' }}
                  onClick={() => handleClickNumberTotal('interface', [StateListEnum.APPROVAL_IN_PROGRESS])}
                >
                  {userWorkStatus?.workStatusForInterface?.totalNumberOfInterfaceWithApprovalInProgress || 0}
                </NumberStyled>
                건
              </BoldTypography>
              <BoldTypography>
                결재완료 총
                <NumberStyled
                  sx={{ cursor: 'pointer' }}
                  onClick={() =>
                    handleClickNumberTotal('interface', [StateListEnum.DEPLOYED, StateListEnum.DEPLOY_ERROR])
                  }
                >
                  {userWorkStatus?.workStatusForInterface?.totalNumberOfInterfaceWithApprovalComplete || 0}
                </NumberStyled>
                건
              </BoldTypography>
            </Stack>
          </SummaryWrapper>
        ) : (
          <Stack
            gap="10px"
            flexDirection="row"
          >
            <SummaryWrapper sx={{ width: '50%' }}>
              <BoldTypography>인터페이스</BoldTypography>
              <Stack
                divider={
                  <Divider
                    orientation="vertical"
                    flexItem
                    sx={{ margin: '0 30px' }}
                  />
                }
              >
                <BoldTypography>
                  총
                  <NumberStyled
                    sx={{ color: (theme) => theme.palette.blue[500], cursor: 'pointer' }}
                    onClick={
                      user?.role === UserRoleEnum.ROLE_NORMAL || user?.role === UserRoleEnum.ROLE_ADMIN
                        ? () => handleClickNumberTotal('interface')
                        : undefined
                    }
                  >
                    {userWorkStatus?.workStatusForInterface?.totalNumberOfInterface || 0}
                  </NumberStyled>
                  건
                </BoldTypography>
                <BoldTypography>
                  배포오류
                  <NumberStyled
                    sx={{ color: (theme) => theme.palette.red[500], cursor: 'pointer' }}
                    onClick={
                      user?.role === UserRoleEnum.ROLE_NORMAL || user?.role === UserRoleEnum.ROLE_ADMIN
                        ? () => handleClickNumberTotal('interface', [StateListEnum.DEPLOY_ERROR])
                        : undefined
                    }
                  >
                    {userWorkStatus?.workStatusForInterface?.totalNumberOfInterfaceWithDeployErrorState || 0}
                  </NumberStyled>
                  건
                </BoldTypography>
              </Stack>
            </SummaryWrapper>

            <SummaryWrapper sx={{ width: '50%' }}>
              <BoldTypography>메시지</BoldTypography>
              <Stack
                divider={
                  <Divider
                    orientation="vertical"
                    flexItem
                    sx={{ margin: '0 30px' }}
                  />
                }
              >
                <BoldTypography>
                  총
                  <NumberStyled
                    sx={{ color: (theme) => theme.palette.blue[500], cursor: 'pointer' }}
                    onClick={
                      user?.role === UserRoleEnum.ROLE_NORMAL || user?.role === UserRoleEnum.ROLE_ADMIN
                        ? () => handleClickNumberTotal('message')
                        : undefined
                    }
                  >
                    {userWorkStatus?.workStatusForMessage?.totalNumberOfMessage || 0}
                  </NumberStyled>
                  건
                </BoldTypography>
              </Stack>
            </SummaryWrapper>
          </Stack>
        )}

        <SearchForm
          onChangeForm={handleSearchChange}
          dateRange={dateRange}
        />

        <StyledPageContentSection marginTop>
          {divisionType === EDivisionTypes.INTERFACE ? (
            <TableView<InterfaceDefinitionInfoDto>
              tableName="InterfaceListTable"
              primaryKey="resourceId"
              rows={interfaceData?.content || []}
              columnOptions={interfaceColumnOptions}
              dispatch={tableDispatch}
              onRowClick={(data) => {
                data.state !== InterfaceDefinitionInfoStateEnum.DELETED &&
                  navigate(
                    getRoute(
                      data.state === InterfaceDefinitionInfoStateEnum.SAVED
                        ? paths.integratedInquiry.interfaceEdit
                        : paths.integratedInquiry.interfaceDetail,
                      { id: data.resourceId }
                    ),
                    {
                      state: {
                        queryParams: tableFilter,
                        from: pathname,
                      },
                    }
                  );
              }}
              totalCountTitle="전체"
              tableConfig={{ ...tableConfig, totalCount: interfaceData?.totalElements || 0 }}
              showPaging
              showOrderNumber
              isLoading={interfaceFetching}
            />
          ) : (
            <TableView<MessageInfoDto>
              tableName="MessageListTable"
              primaryKey="resourceId"
              rows={messageData?.content || []}
              columnOptions={messageColumnOptions}
              dispatch={tableDispatch}
              onRowClick={(data) => {
                navigate(
                  getRoute(
                    data.state === MessageInfoStateEnum.SAVED
                      ? paths.integratedInquiry.messageEdit
                      : paths.integratedInquiry.messageDetail,
                    { id: data.resourceId }
                  ),
                  {
                    state: {
                      queryParams: tableFilter,
                      from: pathname,
                    },
                  }
                );
              }}
              totalCountTitle="전체"
              tableConfig={{ ...tableConfig, totalCount: messageData?.totalElements || 0 }}
              showPaging
              showOrderNumber
            />
          )}
        </StyledPageContentSection>
      </PageContentWrapper>

      {/* 30124 */}
      <DeployDetailModal
        resourceId={deployResourceId}
        modalRef={deployErrorDetailModalRef}
      />

      {/* 30117 */}
      <ApprovalInquiry
        modalRef={approvalInquiryModalRef}
        resourceId={deployResourceId}
      />

      {/* 30118 */}
      <ApprovalInquiryRejected
        modalRef={approvalInquiryRejectedModalRef}
        interfaceResourceId={deployResourceId}
        onReAssignSuccess={() => {
          refetchInterfaceData();
        }}
      />
    </FormProvider>
  );
};

export default MyJobStatusSearch;
