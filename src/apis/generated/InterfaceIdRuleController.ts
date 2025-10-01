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
  GetInterfaceIdRuleDataDto,
  SaveInterfaceIdRuleDataDto,
  SaveInterfaceIdRuleErrorDto,
  SaveInterfaceIdRuleRequestDto,
} from './data-contracts';
import { ContentType, HttpClient, RequestParams } from './http-client';

export class InterfaceIdRuleController<SecurityDataType = unknown> {
  http: HttpClient<SecurityDataType>;

  constructor(http: HttpClient<SecurityDataType>) {
    this.http = http;
  }

  /**
   * @description save interface id rule
   *
   * @tags interface-id-rule-controller
   * @name SaveInterfaceIdRule
   * @summary Save Interface Id Rule
   * @request POST:/v1/interface-id-rule
   * @secure
   * @response `200` `SaveInterfaceIdRuleDataDto` OK
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   */
  saveInterfaceIdRule = (data: SaveInterfaceIdRuleRequestDto, params: RequestParams = {}) =>
    this.http.request<SaveInterfaceIdRuleDataDto, SaveInterfaceIdRuleErrorDto>({
      path: `/v1/interface-id-rule`,
      method: 'POST',
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * No description
   *
   * @tags interface-id-rule-controller
   * @name GetInterfaceIdRule
   * @request GET:/v1/interface-id-rule/{interfaceType}
   * @secure
   * @response `200` `GetInterfaceIdRuleDataDto` OK
   */
  getInterfaceIdRule = (interfaceType: string, params: RequestParams = {}) =>
    this.http.request<GetInterfaceIdRuleDataDto, any>({
      path: `/v1/interface-id-rule/${interfaceType}`,
      method: 'GET',
      secure: true,
      ...params,
    });
}
