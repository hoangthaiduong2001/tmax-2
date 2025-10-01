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
  ComposeBusinessSystemStructureDataDto,
  ComposeBusinessSystemStructureErrorDto,
  ComposeBusinessSystemStructureRequestDto,
  GetBusinessSystemStructureDataDto,
  GetBusinessSystemStructureErrorDto,
} from './data-contracts';
import { ContentType, HttpClient, RequestParams } from './http-client';

export class BusinessSystemStructure<SecurityDataType = unknown> {
  http: HttpClient<SecurityDataType>;

  constructor(http: HttpClient<SecurityDataType>) {
    this.http = http;
  }

  /**
   * @description Get business System code structure.
   *
   * @tags Business System Structure
   * @name GetBusinessSystemStructure
   * @summary Business System Code Structure
   * @request GET:/v1/business-system-structure
   * @secure
   * @response `200` `GetBusinessSystemStructureDataDto` OK
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   */
  getBusinessSystemStructure = (params: RequestParams = {}) =>
    this.http.request<GetBusinessSystemStructureDataDto, GetBusinessSystemStructureErrorDto>({
      path: `/v1/business-system-structure`,
      method: 'GET',
      secure: true,
      ...params,
    });
  /**
   * @description Compose business system code structure.
   *
   * @tags Business System Structure
   * @name ComposeBusinessSystemStructure
   * @summary Compose Business System Code Structure
   * @request POST:/v1/business-system-structure
   * @secure
   * @response `201` `ComposeBusinessSystemStructureDataDto` CREATED
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   */
  composeBusinessSystemStructure = (data: ComposeBusinessSystemStructureRequestDto, params: RequestParams = {}) =>
    this.http.request<ComposeBusinessSystemStructureDataDto, ComposeBusinessSystemStructureErrorDto>({
      path: `/v1/business-system-structure`,
      method: 'POST',
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
}
