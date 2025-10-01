import { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useLocation, useNavigate } from 'react-router-dom';

import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import { Button, Stack } from '@mui/material';

import CommonTextField from '@/components/atoms/input/CommonTextField';
import SelectControlLabel from '@/components/molecules/formControls/SelectControlLabel';
import PageContentWrapper from '@/components/molecules/pageContentWrapper';
import PageTitle from '@/components/molecules/pageTitle';
import Header from '@/components/organisms/header';
import TableView from '@/components/organisms/table/tableView';
import useTableView from '@/components/organisms/table/tableView/hooks/useTable';
import { TableViewActions } from '@/components/organisms/table/tableView/state/action';

import { TemplateDto, TemplatePageQueryDto } from '@/apis/generated/data-contracts';
import { useGetResourceTemplateList } from '@/apis/hooks/resourceTemplate.hook';
import {
  conditionOptions,
  templateColumnOptions,
  templateFilterDefaultValues,
  templateManageBreadcrumb,
} from '@/pages/system-management/EIMS95105P/const';
import { TemplateManagementModel } from '@/pages/system-management/EIMS95105P/model';
import { ITemplateFilterSearchRequest } from '@/pages/system-management/EIMS95105P/types';
import { paths } from '@/routes/paths';
import { isSubObject } from '@/utils/helpers/format';
import { getRoute } from '@/utils/helpers/route';
import useClearLocationState from '@/utils/hooks/useClearLocationState';

import { SortDirectionTypes } from '@/constants/table';
import { dropdownSize } from '@/constants/theme';
import {
  FilterFormActions,
  FormContainer,
  FormControlContainer,
  PageContainer,
  StyledPageContentSection,
} from '@/styled/components';

const resolver = classValidatorResolver(TemplateManagementModel);

const TemplateManagement = () => {
  useClearLocationState();
  const navigate = useNavigate();
  const { pathname, state } = useLocation();

  const {
    dispatch: tableViewDispatch,
    queryParams,
    tableConfig,
  } = useTableView<TemplateDto, TemplatePageQueryDto>({
    filterDefault: state?.queryParams || {},
    sortDefault: {
      field: state?.queryParams?.sortKey || 'creationDate',
      direction: state?.queryParams?.sortType ? state?.queryParams?.sortType.toLowerCase() : SortDirectionTypes.DESC,
    },
  });

  const {
    data: templateDataResponse,
    isFetching,
    refetch,
  } = useGetResourceTemplateList({
    queryParams: queryParams,
  });

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ITemplateFilterSearchRequest>({
    resolver,
    defaultValues: templateFilterDefaultValues,
  });

  const handleRowClick = (data: TemplateDto) => {
    navigate(getRoute(paths.template.detail, { id: data?.resourceId || 0 }), {
      state: { queryParams, from: pathname },
    });
  };

  const onResetForm = () => {
    reset(templateFilterDefaultValues);
    handleSearchChange({
      ...templateFilterDefaultValues,
    });
  };

  const handleSearchChange = (values: ITemplateFilterSearchRequest) => {
    const filter = { [values.cond]: values.condVal };

    if (isSubObject(queryParams, filter)) {
      refetch();
    } else {
      TableViewActions.changeFilterServer(tableViewDispatch)(filter);
    }
  };

  useEffect(() => {
    if (state?.queryParams) {
      const optionValues = conditionOptions.map((option) => option.value);
      for (const [key, value] of Object.entries(state?.queryParams)) {
        if (optionValues.includes(key)) {
          reset({
            cond: key,
            condVal: (value || '') as string,
          });
          break;
        }
      }
    }
  }, []);

  return (
    <PageContainer>
      <Header>
        <PageTitle
          breadcrumbs={templateManageBreadcrumb}
          title="양식 관리"
          isShowBackIcon={false}
        />
      </Header>

      <PageContentWrapper>
        <StyledPageContentSection>
          <FormContainer columns={1}>
            <FormControlContainer>
              {/* Search Form */}
              <Stack
                alignItems="center"
                columnGap={2}
              >
                <Controller
                  name="cond"
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <SelectControlLabel
                      label="조회조건"
                      options={conditionOptions}
                      onChange={onChange}
                      value={value}
                      controlSx={{ paddingRight: 0 }}
                      placeholder="PlaceHolder"
                      selectSx={{ width: dropdownSize.medium }}
                      isUseLabelWithDefault={false}
                    />
                  )}
                />
                <Controller
                  name="condVal"
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <CommonTextField
                      value={value}
                      onChange={onChange}
                      margin="none"
                      sx={{ paddingRight: 3 }}
                      placeholder="PlaceHolder"
                      errorMessage={errors.condVal?.message}
                      maxLength={50}
                    />
                  )}
                />
              </Stack>
            </FormControlContainer>
          </FormContainer>

          {/* button */}
          <FilterFormActions>
            <Button
              variant="text"
              color="secondary"
              onClick={onResetForm}
              size="small"
            >
              초기화
            </Button>
            <Button
              variant="contained"
              size="medium"
              className="pageSearchButton"
              type="submit"
              onClick={handleSubmit(handleSearchChange)}
            >
              검색
            </Button>
          </FilterFormActions>
        </StyledPageContentSection>

        {/* Table */}
        <StyledPageContentSection marginTop>
          <TableView
            tableName="MessageTypeListTable"
            primaryKey="no"
            rows={templateDataResponse?.content || []}
            dispatch={tableViewDispatch}
            columnOptions={templateColumnOptions}
            tableConfig={{ ...tableConfig, totalCount: templateDataResponse?.totalElements || 0 }}
            showOrderNumber
            isLoading={isFetching}
            onRowClick={handleRowClick}
            totalCountTitle="전체"
            showPaging
          />
        </StyledPageContentSection>
      </PageContentWrapper>
    </PageContainer>
  );
};

export default TemplateManagement;
