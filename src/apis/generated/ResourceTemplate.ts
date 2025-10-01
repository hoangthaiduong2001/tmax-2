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
  FindTemplatesDataDto,
  FindTemplatesErrorDto,
  FindTemplatesParamsDto,
  GetByNameDataDto,
  GetByResourceIdDataDto,
} from './data-contracts';
import { HttpClient, RequestParams } from './http-client';

export class ResourceTemplate<SecurityDataType = unknown> {
  http: HttpClient<SecurityDataType>;

  constructor(http: HttpClient<SecurityDataType>) {
    this.http = http;
  }

  /**
   * No description
   *
   * @tags Resource Template
   * @name FindTemplates
   * @summary Find Templates with Query
   * @request GET:/v1/resource-template
   * @secure
   * @response `200` `FindTemplatesDataDto` OK
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   */
  findTemplates = (query: FindTemplatesParamsDto, params: RequestParams = {}) =>
    this.http.request<FindTemplatesDataDto, FindTemplatesErrorDto>({
      path: `/v1/resource-template`,
      method: 'GET',
      query: query,
      secure: true,
      ...params,
    });
  /**
   * No description
   *
   * @tags Resource Template
   * @name GetByResourceId
   * @summary Find Templates with Resource Id
   * @request GET:/v1/resource-template/{resource-id}
   * @secure
   * @response `200` `GetByResourceIdDataDto` OK
   */
  getByResourceId = (resourceId: number, params: RequestParams = {}) =>
    this.http.request<GetByResourceIdDataDto, any>({
      path: `/v1/resource-template/${resourceId}`,
      method: 'GET',
      secure: true,
      ...params,
    });
  /**
   * No description
   *
   * @tags Resource Template
   * @name GetByName
   * @summary Find Templates with Name
   * @request GET:/v1/name/{name}/resource-template
   * @secure
   * @response `200` `GetByNameDataDto` OK
   */
  getByName = (name: string, params: RequestParams = {}) =>
    this.http.request<GetByNameDataDto, any>({
      path: `/v1/name/${name}/resource-template`,
      method: 'GET',
      secure: true,
      ...params,
    });
}
