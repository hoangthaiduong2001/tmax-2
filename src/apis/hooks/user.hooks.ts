import { useMutation, UseMutationResult, useQuery, useQueryClient, UseQueryResult } from '@tanstack/react-query';

import {
  ChangePasswordRequestDto,
  ChangeUserPasswordDataDto,
  ChangeUserPasswordErrorDto,
  DeleteUserDataDto,
  DeleteUserErrorDto,
  GetUserDataDto,
  GetUserErrorDto,
  GetUserListDataDto,
  GetUserListErrorDto,
  GetUserLoginHistoryDataDto,
  GetUserLoginHistoryErrorDto,
  GetUserNotificationDataDto,
  GetUserNotificationErrorDto,
  GetUserNotificationParamsDto,
  GetUserWorkStatusDataDto,
  GetUserWorkStatusErrorDto,
  InitUserPasswordDataDto,
  InitUserPasswordErrorDto,
  InitUserPasswordPayloadDto,
  RegisterUserRequestDto,
  UpdateUser2DataDto,
  UpdateUser2ErrorDto,
  UpdateUserDataDto,
  UpdateUserErrorDto,
  UpdateUserRequestDto,
  UserLoginHistoryPageQueryDto,
  UserPageQueryDto,
} from '@/apis/generated/data-contracts';
import { User } from '@/apis/generated/User';
import { removeEmptyProperties } from '@/utils/helpers/format';

import httpClient from '@/config/httpClient';

export const userApi = new User(httpClient);

const queryKeys = {
  getAll: 'getUserList',
  getUserByResourceId: 'getUserByResourceId',
  getUserLoginHistory: 'getUserLoginHistory',
  getUserWorkStatus: 'getUserWorkStatus',
};

export const useDeleteUser = (): UseMutationResult<DeleteUserDataDto, DeleteUserErrorDto, number> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (resourceId: number) => {
      return userApi.deleteUser(resourceId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries([queryKeys.getAll]);
    },
  });
};

export const useGetUserByResourceId = ({
  resourceId,
  onError,
  isEnabled = true,
}: {
  resourceId: number;
  onError?: (error: GetUserErrorDto) => void;
  isEnabled?: boolean;
}): UseQueryResult<GetUserDataDto, GetUserErrorDto> => {
  return useQuery({
    queryKey: [queryKeys.getUserByResourceId, resourceId],
    queryFn: () => {
      return userApi.getUser(resourceId);
    },
    onError,
    enabled: !!resourceId && isEnabled,
  });
};

export const useGetAllUser = ({
  queryParams,
  enabled = true,
}: {
  queryParams: UserPageQueryDto;
  enabled?: boolean;
}): UseQueryResult<GetUserListDataDto, GetUserListErrorDto> => {
  return useQuery({
    queryKey: [queryKeys.getAll, queryParams],
    queryFn: () => {
      return userApi.getUserList({ requestParams: removeEmptyProperties(queryParams) });
    },
    enabled,
    keepPreviousData: true,
  });
};

export const useGetUserLoginHistory = ({
  queryParams,
  enabled = true,
}: {
  queryParams: UserLoginHistoryPageQueryDto;
  enabled?: boolean;
}): UseQueryResult<GetUserLoginHistoryDataDto, GetUserLoginHistoryErrorDto> => {
  return useQuery({
    queryKey: [queryKeys.getUserLoginHistory, queryParams],
    queryFn: () => {
      return userApi.getUserLoginHistory({ requestParams: removeEmptyProperties(queryParams) });
    },
    enabled,
    keepPreviousData: true,
  });
};

export const useChangeUserPassword = ({
  resourceId,
}: {
  resourceId: number;
}): UseMutationResult<ChangeUserPasswordDataDto, ChangeUserPasswordErrorDto, ChangePasswordRequestDto> => {
  return useMutation({
    mutationFn: (payload: ChangePasswordRequestDto) => {
      return userApi.changeUserPassword(resourceId, payload);
    },
  });
};

export const useResetUserPassword = ({
  resourceId,
}: {
  resourceId: number;
}): UseMutationResult<InitUserPasswordDataDto, InitUserPasswordErrorDto, InitUserPasswordPayloadDto> => {
  return useMutation({
    mutationFn: (payload: InitUserPasswordPayloadDto) => {
      return userApi.initUserPassword(resourceId, payload);
    },
  });
};

export const useCreateUser = (): UseMutationResult<
  UpdateUser2DataDto,
  UpdateUser2ErrorDto,
  RegisterUserRequestDto,
  unknown
> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: RegisterUserRequestDto) => {
      return userApi.updateUser2(payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries([queryKeys.getAll]);
    },
  });
};

export const useUpdateUser = ({
  resourceId,
}: {
  resourceId: number;
}): UseMutationResult<UpdateUserDataDto, UpdateUserErrorDto, UpdateUserRequestDto> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateUserRequestDto) => {
      return userApi.updateUser(resourceId, payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries([queryKeys.getAll]);
      queryClient.invalidateQueries({
        queryKey: [queryKeys.getUserByResourceId, resourceId],
        exact: true,
      });
    },
  });
};

export const useGetNotification = ({
  userNotificationParams,
  onError,
  onSuccess,
  isEnabled = true,
}: {
  userNotificationParams: GetUserNotificationParamsDto;
  onError?: (error: GetUserErrorDto) => void;
  onSuccess?: (data: GetUserNotificationDataDto) => void;
  isEnabled?: boolean;
}): UseQueryResult<GetUserNotificationDataDto, GetUserNotificationErrorDto> => {
  return useQuery({
    queryKey: [queryKeys.getUserByResourceId, userNotificationParams],
    queryFn: () => {
      return userApi.getUserNotification(userNotificationParams);
    },
    onError,
    onSuccess,
    enabled: !!userNotificationParams && isEnabled,
  });
};

export const useGetUserWorkStatus = ({
  onError,
}: {
  onError?: (error: GetUserWorkStatusErrorDto) => void;
  isEnabled?: boolean;
}): UseQueryResult<GetUserWorkStatusDataDto, GetUserWorkStatusErrorDto> => {
  return useQuery({
    queryKey: [queryKeys.getUserWorkStatus],
    queryFn: () => {
      return userApi.getUserWorkStatus({ userDetails: {} });
    },
    onError,
  });
};
