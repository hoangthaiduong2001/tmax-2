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
  CreateDeployServerDataDto,
  CreateDeployServerErrorDto,
  CreateDeploySystemRequestDto,
  DeleteDeployServerDataDto,
  DeleteDeployServerErrorDto,
  GetDeployServerDataDto,
  GetDeployServerErrorDto,
  GetDeployServerListDataDto,
  GetDeployServerListErrorDto,
  GetDeployServerListParamsDto,
  GetInterfaceLatestHistoryDataDto,
  GetInterfaceLatestHistoryErrorDto,
  GetSuccessedHistoryByInterfaceResourceDataDto,
  GetSuccessedHistoryByInterfaceResourceErrorDto,
  GetSuccessedHistoryByInterfaceResourceParamsDto,
  UpdateDeployServerDataDto,
  UpdateDeployServerErrorDto,
  UpdateDeploySystemRequestDto,
} from './data-contracts';
import { ContentType, HttpClient, RequestParams } from './http-client';

export class DeploySystemManagement<SecurityDataType = unknown> {
  http: HttpClient<SecurityDataType>;

  constructor(http: HttpClient<SecurityDataType>) {
    this.http = http;
  }

  /**
   * @description Get deploy system detail info.
   *
   * @tags Deploy System Management
   * @name GetDeployServer
   * @summary Deploy System Details
   * @request GET:/v1/deploy-system/{resourceId}
   * @secure
   * @response `200` `GetDeployServerDataDto` OK
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   */
  getDeployServer = (resourceId: number, params: RequestParams = {}) =>
    this.http.request<GetDeployServerDataDto, GetDeployServerErrorDto>({
      path: `/v1/deploy-system/${resourceId}`,
      method: 'GET',
      secure: true,
      ...params,
    });
  /**
   * @description Update deploy system information.
   *
   * @tags Deploy System Management
   * @name UpdateDeployServer
   * @summary Update Deploy System
   * @request PUT:/v1/deploy-system/{resourceId}
   * @secure
   * @response `200` `UpdateDeployServerDataDto` UPDATED
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   */
  updateDeployServer = (resourceId: number, data: UpdateDeploySystemRequestDto, params: RequestParams = {}) =>
    this.http.request<UpdateDeployServerDataDto, UpdateDeployServerErrorDto>({
      path: `/v1/deploy-system/${resourceId}`,
      method: 'PUT',
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description Delete deploy system.
   *
   * @tags Deploy System Management
   * @name DeleteDeployServer
   * @summary Delete Deploy System
   * @request DELETE:/v1/deploy-system/{resourceId}
   * @secure
   * @response `204` `DeleteDeployServerDataDto` DELETED
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   */
  deleteDeployServer = (resourceId: number, params: RequestParams = {}) =>
    this.http.request<DeleteDeployServerDataDto, DeleteDeployServerErrorDto>({
      path: `/v1/deploy-system/${resourceId}`,
      method: 'DELETE',
      secure: true,
      ...params,
    });
  /**
   * @description Get deploy system list.
   *
   * @tags Deploy System Management
   * @name GetDeployServerList
   * @summary Deploy System List
   * @request GET:/v1/deploy-system
   * @secure
   * @response `200` `GetDeployServerListDataDto` OK
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   */
  getDeployServerList = (query: GetDeployServerListParamsDto, params: RequestParams = {}) =>
    this.http.request<GetDeployServerListDataDto, GetDeployServerListErrorDto>({
      path: `/v1/deploy-system`,
      method: 'GET',
      query: query,
      secure: true,
      ...params,
    });
  /**
   * @description Create new deploy system.
   *
   * @tags Deploy System Management
   * @name CreateDeployServer
   * @summary Create Deploy System
   * @request POST:/v1/deploy-system
   * @secure
   * @response `201` `CreateDeployServerDataDto` CREATED
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   */
  createDeployServer = (data: CreateDeploySystemRequestDto, params: RequestParams = {}) =>
    this.http.request<CreateDeployServerDataDto, CreateDeployServerErrorDto>({
      path: `/v1/deploy-system`,
      method: 'POST',
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * No description
   *
   * @tags Deploy System Management
   * @name GetSuccessedHistoryByInterfaceResource
   * @summary Success Deploy History List of Interface
   * @request GET:/v1/interface/{resource-id}/deploy-history
   * @secure
   * @response `200` `GetSuccessedHistoryByInterfaceResourceDataDto` OK
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   */
  getSuccessedHistoryByInterfaceResource = (
    { resourceId, ...query }: GetSuccessedHistoryByInterfaceResourceParamsDto,
    params: RequestParams = {},
  ) =>
    this.http.request<GetSuccessedHistoryByInterfaceResourceDataDto, GetSuccessedHistoryByInterfaceResourceErrorDto>({
      path: `/v1/interface/${resourceId}/deploy-history`,
      method: 'GET',
      query: query,
      secure: true,
      ...params,
    });
  /**
   * @description get the latest deploy history of interface.
   *
   * @tags Deploy System Management
   * @name GetInterfaceLatestHistory
   * @summary Latest Deploy History of Interface
   * @request GET:/v1/interface/{resource-id}/deploy-history/latest
   * @secure
   * @response `200` `GetInterfaceLatestHistoryDataDto` OK
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   */
  getInterfaceLatestHistory = (resourceId: number, params: RequestParams = {}) =>
    this.http.request<GetInterfaceLatestHistoryDataDto, GetInterfaceLatestHistoryErrorDto>({
      path: `/v1/interface/${resourceId}/deploy-history/latest`,
      method: 'GET',
      secure: true,
      ...params,
    });
}
