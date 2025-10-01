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
  CreateCommonCodeDataDto,
  CreateCommonCodeErrorDto,
  CreateCommonCodeRequestDto,
  DeleteCommonCodeDataDto,
  DeleteCommonCodeErrorDto,
  GetCommonCodeByCodeDataDto,
  GetCommonCodeByCodeErrorDto,
  GetCommonCodeByResourceIdDataDto,
  GetCommonCodeByResourceIdErrorDto,
  GetCommonCodeListDataDto,
  GetCommonCodeListErrorDto,
  GetCommonCodeListParamsDto,
  UpdateCommonCodeDataDto,
  UpdateCommonCodeErrorDto,
  UpdateCommonCodeRequestDto,
} from './data-contracts';
import { ContentType, HttpClient, RequestParams } from './http-client';

export class CommonCode<SecurityDataType = unknown> {
  http: HttpClient<SecurityDataType>;

  constructor(http: HttpClient<SecurityDataType>) {
    this.http = http;
  }

  /**
   * @description Get common code detail info by resource id.
   *
   * @tags Common Code
   * @name GetCommonCodeByResourceId
   * @summary Common Code Details
   * @request GET:/v1/common-code/{resourceId}
   * @secure
   * @response `200` `GetCommonCodeByResourceIdDataDto` OK
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   */
  getCommonCodeByResourceId = (resourceId: number, params: RequestParams = {}) =>
    this.http.request<GetCommonCodeByResourceIdDataDto, GetCommonCodeByResourceIdErrorDto>({
      path: `/v1/common-code/${resourceId}`,
      method: 'GET',
      secure: true,
      ...params,
    });
  /**
   * @description Update common code.
   *
   * @tags Common Code
   * @name UpdateCommonCode
   * @summary Update Common Code
   * @request PUT:/v1/common-code/{resourceId}
   * @secure
   * @response `200` `UpdateCommonCodeDataDto` UPDATED
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   */
  updateCommonCode = (resourceId: number, data: UpdateCommonCodeRequestDto, params: RequestParams = {}) =>
    this.http.request<UpdateCommonCodeDataDto, UpdateCommonCodeErrorDto>({
      path: `/v1/common-code/${resourceId}`,
      method: 'PUT',
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description Delete common code.
   *
   * @tags Common Code
   * @name DeleteCommonCode
   * @summary Delete Common Code
   * @request DELETE:/v1/common-code/{resourceId}
   * @secure
   * @response `204` `DeleteCommonCodeDataDto` DELETED
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   */
  deleteCommonCode = (resourceId: number, params: RequestParams = {}) =>
    this.http.request<DeleteCommonCodeDataDto, DeleteCommonCodeErrorDto>({
      path: `/v1/common-code/${resourceId}`,
      method: 'DELETE',
      secure: true,
      ...params,
    });
  /**
   * @description Get common code list.
   *
   * @tags Common Code
   * @name GetCommonCodeList
   * @summary Common Code List
   * @request GET:/v1/common-code
   * @secure
   * @response `200` `GetCommonCodeListDataDto` OK
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   */
  getCommonCodeList = (query: GetCommonCodeListParamsDto, params: RequestParams = {}) =>
    this.http.request<GetCommonCodeListDataDto, GetCommonCodeListErrorDto>({
      path: `/v1/common-code`,
      method: 'GET',
      query: query,
      secure: true,
      ...params,
    });
  /**
   * @description Create new common code.
   *
   * @tags Common Code
   * @name CreateCommonCode
   * @summary Create Common Code
   * @request POST:/v1/common-code
   * @secure
   * @response `201` `CreateCommonCodeDataDto` CREATED
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `409` `ErrorResponseDto` CONFLICT
   */
  createCommonCode = (data: CreateCommonCodeRequestDto, params: RequestParams = {}) =>
    this.http.request<CreateCommonCodeDataDto, CreateCommonCodeErrorDto>({
      path: `/v1/common-code`,
      method: 'POST',
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description Get common code detail info by code name.
   *
   * @tags Common Code
   * @name GetCommonCodeByCode
   * @summary Common Code Details
   * @request GET:/v1/common-code/code/{code}
   * @secure
   * @response `200` `GetCommonCodeByCodeDataDto` OK
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   */
  getCommonCodeByCode = (code: string, params: RequestParams = {}) =>
    this.http.request<GetCommonCodeByCodeDataDto, GetCommonCodeByCodeErrorDto>({
      path: `/v1/common-code/code/${code}`,
      method: 'GET',
      secure: true,
      ...params,
    });
}
