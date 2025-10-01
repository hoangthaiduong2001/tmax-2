import { Controller, useForm } from 'react-hook-form';

import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import { Box, Button, Grid, Paper } from '@mui/material';

import CommonTextField from '@/components/atoms/input/CommonTextField';
import PageContentWrapper from '@/components/molecules/pageContentWrapper';
import PageTitle from '@/components/molecules/pageTitle';
import Header from '@/components/organisms/header';
import TableView from '@/components/organisms/table/tableView';
import useTableView from '@/components/organisms/table/tableView/hooks/useTable';

import { RegisterUserRequestRoleEnum, UserInfoDto } from '@/apis/generated/data-contracts';
import { useCreateUser, useDeleteUser, useGetAllUser } from '@/apis/hooks/user.hooks';
import { apiBreadcrumbs, columnOptions } from '@/pages/demo/api/constants';
import { CreateUserModel } from '@/pages/demo/api/types';
import { Alert } from '@/utils/alert';

import { SortDirectionTypes } from '@/constants/table';
import { PageActionsWrapper } from '@/styled/components';
import { ITableViewColumnOption } from '@/types/tableView';

const resolver = classValidatorResolver(CreateUserModel);

const Api = () => {
  // Api will be define by hooks in src/apis/hooks
  // Api hooks will be divide into 2 type: query and mutation
  // Query: GET method
  // Mutation: POST, PUT, PATCH, DELETE method

  // We using swagger-typescript-api to generate DTO from Swagger
  // We also using react-query to cache data or something like invalidate, refect, etc...
  // Please go to src/apis/hooks/user.hooks.ts for more detail about define a api hook
  // Next section is demo and description for using api hook

  // Visit https://tanstack.com/query/latest/docs/react/reference/useQuery to know more properties useQuery provide
  const {
    data: userList,
    refetch,
    isFetching: isGetAllUserLoading,
  } = useGetAllUser({
    queryParams: {
      pageNumber: 1,
      pageSize: 25,
    },
  });

  // Visit https://tanstack.com/query/latest/docs/react/reference/useMutation to know more properties useMutation provide
  const { isLoading: isCreateUserLoading, mutate: createUser } = useCreateUser();

  const { isLoading: isDeleteUserLoading, mutate: deleteUser } = useDeleteUser();

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver,
    values: {
      id: '',
      password: '',
      name: '',
      email: '',
      role: RegisterUserRequestRoleEnum.ROLE_NORMAL,
      phoneNumber: '',
      contactNumber: '',
    },
  });

  const handleSubmitForm = handleSubmit((values: any) => {
    createUser(values, {
      onSuccess: () => {
        reset();
      },
      onError: (err) => {
        Alert(err.message || 'Something went wrong', 'Severe');
      },
    });
  });

  const { dispatch: tableViewDispatch, tableConfig } = useTableView<UserInfoDto>({
    sortDefault: {
      field: 'id',
      direction: SortDirectionTypes.ASC,
    },
  });

  const newColumnOptions: ITableViewColumnOption<UserInfoDto>[] = [
    ...columnOptions,
    {
      field: 'action',
      label: 'Action',
      valueRenderAs: (rowData) => {
        if (!['admin', 'manager', 'normal'].includes(rowData.id)) {
          return (
            <Button
              onClick={() => {
                deleteUser(rowData.resourceId || 0, {
                  onSuccess: () => {
                    Alert('Delete user success', 'Info');
                  },
                });
              }}
              disabled={isDeleteUserLoading}
            >
              Delete
            </Button>
          );
        }
      },
    },
  ];

  return (
    <>
      <Header>
        <PageTitle
          breadcrumbs={apiBreadcrumbs}
          title="API Demo Page"
        />
        <PageActionsWrapper>
          <Button
            variant="outlined"
            size="large"
            onClick={() => {
              console.log('Top action button clicked');
            }}
          >
            Top action button
          </Button>
        </PageActionsWrapper>
      </Header>
      <PageContentWrapper>
        <Paper sx={{ width: '100%', height: 'calc(100vh - 112px)', padding: '16px' }}>
          <Grid
            container
            spacing={5}
          >
            <Grid
              item
              xs={6}
            >
              <Box
                component={'div'}
                display="flex"
                justifyContent="center"
              >
                <Button
                  onClick={() => {
                    // Reload Users List
                    refetch();
                  }}
                  disabled={isGetAllUserLoading}
                >
                  Get all user
                </Button>
              </Box>
              <Box
                component="div"
                marginTop={5}
              >
                <TableView<UserInfoDto>
                  primaryKey="id"
                  rows={userList?.content || []}
                  dispatch={tableViewDispatch}
                  columnOptions={newColumnOptions}
                  tableConfig={tableConfig}
                  tableName="test"
                />
              </Box>
            </Grid>
            <Grid
              item
              xs={6}
            >
              {/* You need to use react-hook-form to create form */}
              {/* Please visit /demo/form for more information */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSubmitForm();
                }}
              >
                <Box
                  component={'div'}
                  display="flex"
                  justifyContent="center"
                >
                  <Button
                    type="submit"
                    disabled={isCreateUserLoading}
                  >
                    Create user
                  </Button>
                </Box>
                <Controller
                  name="id"
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <CommonTextField
                      value={value}
                      onChange={onChange}
                      placeholder="ID"
                      errorMessage={errors.id?.message || ''}
                    />
                  )}
                />
                <Controller
                  name="password"
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <CommonTextField
                      type="password"
                      value={value}
                      onChange={onChange}
                      placeholder="Password"
                      errorMessage={errors.password?.message || ''}
                    />
                  )}
                />
                <Controller
                  name="name"
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <CommonTextField
                      value={value}
                      onChange={onChange}
                      placeholder="Name"
                      errorMessage={errors.name?.message || ''}
                    />
                  )}
                />
                <Controller
                  name="email"
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <CommonTextField
                      value={value}
                      onChange={onChange}
                      placeholder="Email"
                      errorMessage={errors.email?.message || ''}
                    />
                  )}
                />
                <Controller
                  name="phoneNumber"
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <CommonTextField
                      value={value}
                      onChange={onChange}
                      placeholder="Phone number"
                      errorMessage={errors.phoneNumber?.message || ''}
                    />
                  )}
                />
              </form>
            </Grid>
          </Grid>
        </Paper>
      </PageContentWrapper>
    </>
  );
};

export default Api;
