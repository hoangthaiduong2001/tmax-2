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
  FindByResourceIdDataDto,
  FindByResourceIdErrorDto,
  FindWithPageQueryDataDto,
  FindWithPageQueryErrorDto,
  FindWithPageQueryParamsDto,
  RollbackDataDto,
  RollbackErrorDto,
} from './data-contracts';
import { HttpClient, RequestParams } from './http-client';

export class MessageHistory<SecurityDataType = unknown> {
  http: HttpClient<SecurityDataType>;

  constructor(http: HttpClient<SecurityDataType>) {
    this.http = http;
  }

  /**
   * @description rollback to specific message history.
   *
   * @tags Message History
   * @name Rollback
   * @summary Message History Rollback
   * @request POST:/v1/message-history/{resource-id}/rollback
   * @secure
   * @response `200` `RollbackDataDto` OK
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   */
  rollback = (resourceId: number, params: RequestParams = {}) =>
    this.http.request<RollbackDataDto, RollbackErrorDto>({
      path: `/v1/message-history/${resourceId}/rollback`,
      method: 'POST',
      secure: true,
      ...params,
    });
  /**
   * @description Get message history info list.
   *
   * @tags Message History
   * @name FindWithPageQuery
   * @summary Message History Info List
   * @request GET:/v1/message-history
   * @secure
   * @response `200` `FindWithPageQueryDataDto` OK
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   */
  findWithPageQuery = (query: FindWithPageQueryParamsDto, params: RequestParams = {}) =>
    this.http.request<FindWithPageQueryDataDto, FindWithPageQueryErrorDto>({
      path: `/v1/message-history`,
      method: 'GET',
      query: query,
      secure: true,
      ...params,
    });
  /**
   * @description Get message history detail.
   *
   * @tags Message History
   * @name FindByResourceId
   * @summary Message History Detail
   * @request GET:/v1/message-history/{resource-id}
   * @secure
   * @response `200` `FindByResourceIdDataDto` OK
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   */
  findByResourceId = (resourceId: number, params: RequestParams = {}) =>
    this.http.request<FindByResourceIdDataDto, FindByResourceIdErrorDto>({
      path: `/v1/message-history/${resourceId}`,
      method: 'GET',
      secure: true,
      ...params,
    });
}
