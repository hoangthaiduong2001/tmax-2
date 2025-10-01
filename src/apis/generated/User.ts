/* eslint-disable */
/* tslint:disable */
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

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
  GetUserListParamsDto,
  GetUserLoginHistoryDataDto,
  GetUserLoginHistoryErrorDto,
  GetUserLoginHistoryParamsDto,
  GetUserNotificationDataDto,
  GetUserNotificationErrorDto,
  GetUserNotificationParamsDto,
  GetUserWorkStatusDataDto,
  GetUserWorkStatusErrorDto,
  GetUserWorkStatusParamsDto,
  InitUserPasswordDataDto,
  InitUserPasswordErrorDto,
  InitUserPasswordPayloadDto,
  RegisterUserRequestDto,
  UpdateUser2DataDto,
  UpdateUser2ErrorDto,
  UpdateUserDataDto,
  UpdateUserErrorDto,
  UpdateUserRequestDto,
} from './data-contracts';
import { ContentType, HttpClient, RequestParams } from './http-client';

export class User<SecurityDataType = unknown> {
  http: HttpClient<SecurityDataType>;

  constructor(http: HttpClient<SecurityDataType>) {
    this.http = http;
  }

  /**
   * @description Get user detail information.
   *
   * @tags User
   * @name GetUser
   * @summary User Details
   * @request GET:/v1/user/{resourceId}
   * @secure
   * @response `200` `GetUserDataDto` OK
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   */
  getUser = (resourceId: number, params: RequestParams = {}) =>
    this.http.request<GetUserDataDto, GetUserErrorDto>({
      path: `/v1/user/${resourceId}`,
      method: 'GET',
      secure: true,
      ...params,
    });
  /**
   * @description update user information request
   *
   * @tags User
   * @name UpdateUser
   * @summary Update User Information
   * @request PUT:/v1/user/{resourceId}
   * @secure
   * @response `200` `UpdateUserDataDto` UPDATED
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   */
  updateUser = (resourceId: number, data: UpdateUserRequestDto, params: RequestParams = {}) =>
    this.http.request<UpdateUserDataDto, UpdateUserErrorDto>({
      path: `/v1/user/${resourceId}`,
      method: 'PUT',
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description delete user request
   *
   * @tags User
   * @name DeleteUser
   * @summary Delete User
   * @request DELETE:/v1/user/{resourceId}
   * @secure
   * @response `204` `DeleteUserDataDto` DELETED
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   */
  deleteUser = (resourceId: number, params: RequestParams = {}) =>
    this.http.request<DeleteUserDataDto, DeleteUserErrorDto>({
      path: `/v1/user/${resourceId}`,
      method: 'DELETE',
      secure: true,
      ...params,
    });
  /**
   * @description Get user brief information list.
   *
   * @tags User
   * @name GetUserList
   * @summary User brief informations
   * @request GET:/v1/user
   * @secure
   * @response `200` `GetUserListDataDto` OK
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   */
  getUserList = (query: GetUserListParamsDto, params: RequestParams = {}) =>
    this.http.request<GetUserListDataDto, GetUserListErrorDto>({
      path: `/v1/user`,
      method: 'GET',
      query: query,
      secure: true,
      ...params,
    });
  /**
   * @description Register new user.
   *
   * @tags User
   * @name UpdateUser2
   * @summary Register New User
   * @request POST:/v1/user
   * @originalName updateUser
   * @duplicate
   * @secure
   * @response `201` `UpdateUser2DataDto` CREATED
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `409` `ErrorResponseDto` CONFLICT
   */
  updateUser2 = (data: RegisterUserRequestDto, params: RequestParams = {}) =>
    this.http.request<UpdateUser2DataDto, UpdateUser2ErrorDto>({
      path: `/v1/user`,
      method: 'POST',
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description change user password request.
   *
   * @tags User
   * @name ChangeUserPassword
   * @summary Change User Password
   * @request PATCH:/v1/user/{resourceId}/password
   * @secure
   * @response `200` `ChangeUserPasswordDataDto` CHANGED
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   */
  changeUserPassword = (resourceId: number, data: ChangePasswordRequestDto, params: RequestParams = {}) =>
    this.http.request<ChangeUserPasswordDataDto, ChangeUserPasswordErrorDto>({
      path: `/v1/user/${resourceId}/password`,
      method: 'PATCH',
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description init user password request.
   *
   * @tags User
   * @name InitUserPassword
   * @summary Init User Password
   * @request PATCH:/v1/user/{resourceId}/init-password
   * @secure
   * @response `200` `InitUserPasswordDataDto` CHANGED
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   */
  initUserPassword = (resourceId: number, data: InitUserPasswordPayloadDto, params: RequestParams = {}) =>
    this.http.request<InitUserPasswordDataDto, InitUserPasswordErrorDto>({
      path: `/v1/user/${resourceId}/init-password`,
      method: 'PATCH',
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description get user notification data (infinite scroll
   *
   * @tags User
   * @name GetUserNotification
   * @summary Get User Notification
   * @request GET:/v1/user/{userResourceId}/notification
   * @secure
   * @response `200` `GetUserNotificationDataDto` OK
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   */
  getUserNotification = ({ userResourceId, ...query }: GetUserNotificationParamsDto, params: RequestParams = {}) =>
    this.http.request<GetUserNotificationDataDto, GetUserNotificationErrorDto>({
      path: `/v1/user/${userResourceId}/notification`,
      method: 'GET',
      query: query,
      secure: true,
      ...params,
    });
  /**
   * @description Get my work status.
   *
   * @tags User
   * @name GetUserWorkStatus
   * @summary My Work Status
   * @request GET:/v1/user/my-work/status
   * @secure
   * @response `200` `GetUserWorkStatusDataDto` OK
   * @response `403` `ErrorResponseDto` FORBIDDEN
   */
  getUserWorkStatus = (query: GetUserWorkStatusParamsDto, params: RequestParams = {}) =>
    this.http.request<GetUserWorkStatusDataDto, GetUserWorkStatusErrorDto>({
      path: `/v1/user/my-work/status`,
      method: 'GET',
      query: query,
      secure: true,
      ...params,
    });
  /**
   * @description get user login history list.
   *
   * @tags User
   * @name GetUserLoginHistory
   * @summary User Login History
   * @request GET:/v1/user/login-history
   * @secure
   * @response `200` `GetUserLoginHistoryDataDto` OK
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   */
  getUserLoginHistory = (query: GetUserLoginHistoryParamsDto, params: RequestParams = {}) =>
    this.http.request<GetUserLoginHistoryDataDto, GetUserLoginHistoryErrorDto>({
      path: `/v1/user/login-history`,
      method: 'GET',
      query: query,
      secure: true,
      ...params,
    });
}
