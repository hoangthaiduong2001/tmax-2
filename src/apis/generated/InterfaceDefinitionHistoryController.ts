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
  FindWithPageQuery1DataDto,
  FindWithPageQuery1ErrorDto,
  FindWithPageQuery1ParamsDto,
  GetInterfaceDefinitionHistoryDataDto,
  GetInterfaceDefinitionHistoryErrorDto,
  Rollback1DataDto,
  Rollback1ErrorDto,
} from './data-contracts';
import { HttpClient, RequestParams } from './http-client';

export class InterfaceDefinitionHistoryController<SecurityDataType = unknown> {
  http: HttpClient<SecurityDataType>;

  constructor(http: HttpClient<SecurityDataType>) {
    this.http = http;
  }

  /**
   * @description rollback to specific interface version.
   *
   * @tags interface-definition-history-controller
   * @name Rollback1
   * @summary Interface Version Rollback
   * @request POST:/v1/interface-history/{historyResourceId}/rollback
   * @secure
   * @response `204` `Rollback1DataDto` ROLLBACK
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   */
  rollback1 = (historyResourceId: number, params: RequestParams = {}) =>
    this.http.request<Rollback1DataDto, Rollback1ErrorDto>({
      path: `/v1/interface-history/${historyResourceId}/rollback`,
      method: 'POST',
      secure: true,
      ...params,
    });
  /**
   * @description Get interface history list.
   *
   * @tags interface-definition-history-controller
   * @name FindWithPageQuery1
   * @summary Interface History List
   * @request GET:/v1/interface-history
   * @secure
   * @response `200` `FindWithPageQuery1DataDto` OK
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   */
  findWithPageQuery1 = (query: FindWithPageQuery1ParamsDto, params: RequestParams = {}) =>
    this.http.request<FindWithPageQuery1DataDto, FindWithPageQuery1ErrorDto>({
      path: `/v1/interface-history`,
      method: 'GET',
      query: query,
      secure: true,
      ...params,
    });
  /**
   * @description Get interface history detail.
   *
   * @tags interface-definition-history-controller
   * @name GetInterfaceDefinitionHistory
   * @summary Interface History Detail
   * @request GET:/v1/interface-history/{resourceId}
   * @secure
   * @response `200` `GetInterfaceDefinitionHistoryDataDto` OK
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   */
  getInterfaceDefinitionHistory = (resourceId: number, params: RequestParams = {}) =>
    this.http.request<GetInterfaceDefinitionHistoryDataDto, GetInterfaceDefinitionHistoryErrorDto>({
      path: `/v1/interface-history/${resourceId}`,
      method: 'GET',
      secure: true,
      ...params,
    });
}
