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
  GetBusinessSystemCodeDataDto,
  GetBusinessSystemCodeErrorDto,
  GetBusinessSystemCodeParamsDto,
  GetLowLevelBusinessSystemCodeDataDto,
  GetLowLevelBusinessSystemCodeErrorDto,
} from './data-contracts';
import { HttpClient, RequestParams } from './http-client';

export class BusinessSystemCode<SecurityDataType = unknown> {
  http: HttpClient<SecurityDataType>;

  constructor(http: HttpClient<SecurityDataType>) {
    this.http = http;
  }

  /**
   * @description Get business system code details information.
   *
   * @tags Business System Code
   * @name GetBusinessSystemCode
   * @summary Business System Code Details Information
   * @request GET:/v1/business-system-code
   * @secure
   * @response `200` `GetBusinessSystemCodeDataDto` OK
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   */
  getBusinessSystemCode = (query: GetBusinessSystemCodeParamsDto, params: RequestParams = {}) =>
    this.http.request<GetBusinessSystemCodeDataDto, GetBusinessSystemCodeErrorDto>({
      path: `/v1/business-system-code`,
      method: 'GET',
      query: query,
      secure: true,
      ...params,
    });
  /**
   * @description Get lower layer business system codes.
   *
   * @tags Business System Code
   * @name GetLowLevelBusinessSystemCode
   * @summary Lower Layer Business System Code
   * @request GET:/v1/business-system-code/{code}/low-level
   * @secure
   * @response `200` `GetLowLevelBusinessSystemCodeDataDto` OK
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   */
  getLowLevelBusinessSystemCode = (code: string, params: RequestParams = {}) =>
    this.http.request<GetLowLevelBusinessSystemCodeDataDto, GetLowLevelBusinessSystemCodeErrorDto>({
      path: `/v1/business-system-code/${code}/low-level`,
      method: 'GET',
      secure: true,
      ...params,
    });
}
