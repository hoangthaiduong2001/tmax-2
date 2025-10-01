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
  CheckMetaFieldDataDto,
  CheckMetaFieldErrorDto,
  CheckMetaFieldPayloadDto,
  GetMetaFieldDataDto,
  GetMetaFieldErrorDto,
  GetMetaFieldListByPhysicalNamesDataDto,
  GetMetaFieldListByPhysicalNamesErrorDto,
  GetMetaFieldListByPhysicalNamesPayloadDto,
  GetMetaFieldListDataDto,
  GetMetaFieldListErrorDto,
  GetMetaFieldListParamsDto,
} from './data-contracts';
import { ContentType, HttpClient, RequestParams } from './http-client';

export class Meta<SecurityDataType = unknown> {
  http: HttpClient<SecurityDataType>;

  constructor(http: HttpClient<SecurityDataType>) {
    this.http = http;
  }

  /**
   * @description Get meta field list by physical names.
   *
   * @tags Meta
   * @name GetMetaFieldListByPhysicalNames
   * @summary Fill Meta Field Data
   * @request POST:/v1/meta/fill-meta-data
   * @secure
   * @response `200` `GetMetaFieldListByPhysicalNamesDataDto` OK
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   */
  getMetaFieldListByPhysicalNames = (data: GetMetaFieldListByPhysicalNamesPayloadDto, params: RequestParams = {}) =>
    this.http.request<GetMetaFieldListByPhysicalNamesDataDto, GetMetaFieldListByPhysicalNamesErrorDto>({
      path: `/v1/meta/fill-meta-data`,
      method: 'POST',
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description Check message field.
   *
   * @tags Meta
   * @name CheckMetaField
   * @summary Message Field Meta Check
   * @request POST:/v1/meta/check
   * @secure
   * @response `200` `CheckMetaFieldDataDto` OK
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   */
  checkMetaField = (data: CheckMetaFieldPayloadDto, params: RequestParams = {}) =>
    this.http.request<CheckMetaFieldDataDto, CheckMetaFieldErrorDto>({
      path: `/v1/meta/check`,
      method: 'POST',
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description Get meta field list.
   *
   * @tags Meta
   * @name GetMetaFieldList
   * @summary Meta Field List
   * @request GET:/v1/meta
   * @secure
   * @response `200` `GetMetaFieldListDataDto` OK
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   */
  getMetaFieldList = (query: GetMetaFieldListParamsDto, params: RequestParams = {}) =>
    this.http.request<GetMetaFieldListDataDto, GetMetaFieldListErrorDto>({
      path: `/v1/meta`,
      method: 'GET',
      query: query,
      secure: true,
      ...params,
    });
  /**
   * @description Get meta field detail info.
   *
   * @tags Meta
   * @name GetMetaField
   * @summary Meta Field Details
   * @request GET:/v1/meta/{resourceId}
   * @secure
   * @response `200` `GetMetaFieldDataDto` OK
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   */
  getMetaField = (resourceId: number, params: RequestParams = {}) =>
    this.http.request<GetMetaFieldDataDto, GetMetaFieldErrorDto>({
      path: `/v1/meta/${resourceId}`,
      method: 'GET',
      secure: true,
      ...params,
    });
}
