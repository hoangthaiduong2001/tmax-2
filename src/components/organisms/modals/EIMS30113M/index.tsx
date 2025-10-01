import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';

import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import { Box, Button, Tab, Tabs, Typography } from '@mui/material';

import CmDropdown from '@/components/atoms/dropdown';
import CommonTextField from '@/components/atoms/input/CommonTextField';
import TextFieldControlLabel from '@/components/molecules/formControls/TextFieldControlLabel';
import {
  columnCommonCode,
  filterCommonCodeDefaultValues,
  initialDirectInput,
  initialSearchValues,
  selectSearchCommonCodeOptions,
} from '@/components/organisms/modals/EIMS30113M/constants';
import { StyledFormSearchCommonWrapper } from '@/components/organisms/modals/EIMS30113M/styled';
import TabWrapper from '@/components/organisms/modals/EIMS30113M/TabWrapper';
import {
  CommonCodeFilterFormType,
  CSearchCommonCodeModal,
  IDirectInput,
  ISearchCommonCodeModal,
} from '@/components/organisms/modals/EIMS30113M/types';
import FormModal from '@/components/organisms/modals/FormModal';
import TableView from '@/components/organisms/table/tableView';
import useTableView from '@/components/organisms/table/tableView/hooks/useTable';
import { TableViewActions } from '@/components/organisms/table/tableView/state/action';

import { CommonCodeInfoDto, CommonCodePageQuerySortTypeEnum, UserRoleEnum } from '@/apis/generated/data-contracts';
import { useGetCommonCodeList } from '@/apis/hooks/commonCode.hooks';
import { Alert } from '@/utils/alert';
import { isSubObject } from '@/utils/helpers/format';
import { useAuth } from '@/utils/hooks/useAuth';

import { SortDirectionTypes } from '@/constants/table';
import { componentSize } from '@/constants/theme';
import { FormContainer, FormControlContainer } from '@/styled/components';

const resolverModal = classValidatorResolver(CSearchCommonCodeModal);

const SearchCommonCode = ({ onSubmit, modalRef }: ISearchCommonCodeModal) => {
  const [tabIndex, setTabIndex] = useState(0);

  const [open, setOpen] = useState<boolean>(false);

  const { user } = useAuth();

  const {
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm({
    resolver: resolverModal,
    values: initialSearchValues,
  });

  const tableFormRef = useForm({
    values: initialDirectInput,
    resolver: classValidatorResolver(IDirectInput),
    mode: 'onChange',
  });

  const { control: controlDirectInput, reset: resetDirectInput, getValues: getValuesDirectInput } = tableFormRef;

  const {
    dispatch: tableDispatch,
    queryParams: tableFilter,
    tableConfig,
    selectedRows: tableViewSelectedRows,
  } = useTableView<CommonCodeInfoDto, CommonCodeFilterFormType>({
    sortDefault: {
      field: 'resourceId',
      direction: SortDirectionTypes.DESC,
    },
    filterDefault: filterCommonCodeDefaultValues,
  });

  const {
    data: commonCodeListResponse,
    isFetching,
    refetch,
  } = useGetCommonCodeList({
    queryParams: tableFilter,
    enabled: open,
    onError: (res) => {
      Alert(res.message || 'Something went wrong', 'Severe');
    },
  });

  const handleChangeTab = (_event: React.SyntheticEvent, newValue: number) => {
    setTabIndex(newValue);
  };

  const handleSearch = handleSubmit((values) => {
    const transformedData = {};
    transformedData[values.select] = values.field;

    const filter = {
      ...transformedData,
      pageNumber: tableFilter.pageNumber,
      pageSize: tableFilter.pageSize,
      sortKey: tableFilter.sortKey,
      sortType: CommonCodePageQuerySortTypeEnum.DESC,
    };

    TableViewActions.changeSelectedRows(tableDispatch)([]);

    if (!isSubObject(filter, tableFilter)) {
      TableViewActions.changeFilterServer(tableDispatch)(filter);
    } else {
      refetch();
    }
  });

  const handleSubmitData = () => {
    setTabIndex(0);

    if (tabIndex === 0) {
      onSubmit(tableViewSelectedRows[0]);
    } else {
      onSubmit(getValuesDirectInput());
    }
    onVisibleModal(false);
  };

  const handleClear = () => {
    reset();
    resetDirectInput();
    TableViewActions.changeSelectedRows(tableDispatch)([]);
    TableViewActions.changeFilterServer(tableDispatch)(filterCommonCodeDefaultValues);
    setTabIndex(0);
  };

  const onVisibleModal = (isOpen: boolean) => {
    handleClear();
    setOpen(isOpen);
  };

  useEffect(() => {
    if (!open) {
      reset(initialSearchValues);
      handleSearch();
    }
  }, [open]);

  return (
    <FormModal
      ref={modalRef}
      title="공통코드 검색"
      size="m"
      open={open}
      toggleOpen={onVisibleModal}
    >
      {user?.role === UserRoleEnum.ROLE_ADMIN && (
        <Tabs
          className="mainTab"
          value={tabIndex}
          onChange={handleChangeTab}
          indicatorColor="secondary"
          TabIndicatorProps={{ sx: { backgroundColor: (theme) => theme.palette.border['03'] } }}
          textColor="secondary"
        >
          <Tab
            iconPosition="start"
            label="검색결과"
          />
          <Tab
            iconPosition="start"
            label="직접입력"
          />
        </Tabs>
      )}
      <>
        <TabWrapper
          value={tabIndex}
          index={0}
        >
          <StyledFormSearchCommonWrapper>
            <Box
              display="flex"
              flexDirection="row"
              width="100%"
            >
              <Box width={componentSize.dropdownSearchModal}>
                <Controller
                  name="select"
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <CmDropdown
                      data={selectSearchCommonCodeOptions}
                      value={value}
                      onChange={onChange}
                    />
                  )}
                />
              </Box>
              <Box
                marginLeft="4px"
                width="330px"
              >
                <Controller
                  name="field"
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <CommonTextField
                      fullWidth
                      hiddenLabel
                      margin="none"
                      value={value}
                      onChange={onChange}
                      placeholder="검색어 3글자 이상"
                      errorMessage={errors.field?.message}
                    />
                  )}
                />
              </Box>

              <Box
                justifySelf="flex-end"
                sx={{ flexShrink: 0 }}
              >
                <Button
                  sx={{ marginLeft: '12px', width: componentSize.buttonSearchModal }}
                  onClick={handleSearch}
                >
                  검색
                </Button>
              </Box>
            </Box>
          </StyledFormSearchCommonWrapper>
          <Box
            component="div"
            padding="16px 0 20px"
            minHeight="460px"
          >
            <TableView<CommonCodeInfoDto>
              primaryKey="resourceId"
              rows={commonCodeListResponse?.content || []}
              dispatch={tableDispatch}
              tableConfig={{ ...tableConfig, totalCount: commonCodeListResponse?.totalElements || 0 }}
              columnOptions={columnCommonCode}
              showOrderNumber
              useClickedToSelect
              hasSelectRows={false}
              selectedRows={tableViewSelectedRows}
              tableName="commonCodeListTable"
              maxHeight={410}
              isLoading={isFetching}
              totalCountTitle="공통코드 검색결과"
              showPaging
            />
          </Box>
        </TabWrapper>
        {user?.role === UserRoleEnum.ROLE_ADMIN && (
          <TabWrapper
            value={tabIndex}
            index={1}
          >
            <Box minHeight="523px">
              <Typography variant="contentTitle">코드 직접입력</Typography>
              <FormContainer
                columns={2}
                marginTop={4}
              >
                <FormControlContainer>
                  <Controller
                    name="code"
                    control={controlDirectInput}
                    render={({ field: { onChange, value } }) => (
                      <TextFieldControlLabel
                        label="코드"
                        value={value}
                        labelSx={{ minWidth: '90px' }}
                        onChange={onChange}
                        placeholder="코드명"
                        autoComplete="off"
                      />
                    )}
                  />
                </FormControlContainer>
                <FormControlContainer>
                  <Controller
                    name="name"
                    control={controlDirectInput}
                    render={({ field: { onChange, value } }) => (
                      <TextFieldControlLabel
                        label="표시명"
                        value={value}
                        labelSx={{ minWidth: '90px' }}
                        onChange={onChange}
                        placeholder="표시명"
                        autoComplete="off"
                      />
                    )}
                  />
                </FormControlContainer>
              </FormContainer>
            </Box>
          </TabWrapper>
        )}
      </>
      {/* Footer */}
      <Box
        component="div"
        display="flex"
        justifyContent="flex-end"
        gap={3}
      >
        <Button
          variant="text"
          color="inherit"
          onClick={() => onVisibleModal(false)}
        >
          취소
        </Button>
        <Button
          disabled={
            (tableViewSelectedRows.length === 0 && tabIndex === 0) ||
            (tabIndex === 1 && !tableFormRef.formState.isValid)
          }
          onClick={handleSubmitData}
        >
          적용하기
        </Button>
      </Box>
    </FormModal>
  );
};

export default SearchCommonCode;
