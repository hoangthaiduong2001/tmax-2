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
  DeleteInterfaceDefinitionDataDto,
  DeleteInterfaceDefinitionErrorDto,
  GetInterfaceDefinitionByResourceIdDataDto,
  GetInterfaceDefinitionByResourceIdErrorDto,
  GetInterfaceDefinitionListDataDto,
  GetInterfaceDefinitionListErrorDto,
  GetInterfaceDefinitionListParamsDto,
  RecoverInterfaceDefinitionDataDto,
  RegisterInterfaceDefinitionDataDto,
  RegisterInterfaceDefinitionErrorDto,
  SaveInterfaceDefinitionDataDto,
  SaveInterfaceDefinitionErrorDto,
  SaveInterfaceDefinitionRequestDto,
  UpdateInterfaceDefinitionRequestDto,
  UpdateRegisteredInterfaceDataDto,
  UpdateRegisteredInterfaceErrorDto,
  Validate1DataDto,
  Validate1ErrorDto,
} from './data-contracts';
import { ContentType, HttpClient, RequestParams } from './http-client';

export class InterfaceManagement<SecurityDataType = unknown> {
  http: HttpClient<SecurityDataType>;

  constructor(http: HttpClient<SecurityDataType>) {
    this.http = http;
  }

  /**
   * @description Get interface definition detail information.
   *
   * @tags Interface Management
   * @name GetInterfaceDefinitionByResourceId
   * @summary Interface Definition Detail information
   * @request GET:/v1/interface/{resourceId}
   * @secure
   * @response `200` `GetInterfaceDefinitionByResourceIdDataDto` OK
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   */
  getInterfaceDefinitionByResourceId = (resourceId: number, params: RequestParams = {}) =>
    this.http.request<GetInterfaceDefinitionByResourceIdDataDto, GetInterfaceDefinitionByResourceIdErrorDto>({
      path: `/v1/interface/${resourceId}`,
      method: 'GET',
      secure: true,
      ...params,
    });
  /**
   * @description Update interface definition.
   *
   * @tags Interface Management
   * @name UpdateRegisteredInterface
   * @summary Update Interface
   * @request PUT:/v1/interface/{resourceId}
   * @secure
   * @response `200` `UpdateRegisteredInterfaceDataDto` UPDATED
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   */
  updateRegisteredInterface = (
    resourceId: number,
    data: UpdateInterfaceDefinitionRequestDto,
    params: RequestParams = {},
  ) =>
    this.http.request<UpdateRegisteredInterfaceDataDto, UpdateRegisteredInterfaceErrorDto>({
      path: `/v1/interface/${resourceId}`,
      method: 'PUT',
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description Delete interface definition.
   *
   * @tags Interface Management
   * @name DeleteInterfaceDefinition
   * @summary Delete Interface Definition
   * @request DELETE:/v1/interface/{resourceId}
   * @secure
   * @response `204` `DeleteInterfaceDefinitionDataDto` DELETED
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   */
  deleteInterfaceDefinition = (resourceId: number, params: RequestParams = {}) =>
    this.http.request<DeleteInterfaceDefinitionDataDto, DeleteInterfaceDefinitionErrorDto>({
      path: `/v1/interface/${resourceId}`,
      method: 'DELETE',
      secure: true,
      ...params,
    });
  /**
   * @description Get interface definition list page.
   *
   * @tags Interface Management
   * @name GetInterfaceDefinitionList
   * @summary Interface Definition List
   * @request GET:/v1/interface
   * @secure
   * @response `200` `GetInterfaceDefinitionListDataDto` OK
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   */
  getInterfaceDefinitionList = (query: GetInterfaceDefinitionListParamsDto, params: RequestParams = {}) =>
    this.http.request<GetInterfaceDefinitionListDataDto, GetInterfaceDefinitionListErrorDto>({
      path: `/v1/interface`,
      method: 'GET',
      query: query,
      secure: true,
      ...params,
    });
  /**
   * @description save interface definition (temporary storage).
   *
   * @tags Interface Management
   * @name SaveInterfaceDefinition
   * @summary Save Interface Definition
   * @request POST:/v1/interface
   * @secure
   * @response `200` `SaveInterfaceDefinitionDataDto` OK
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `409` `ErrorResponseDto` CONFLICT
   */
  saveInterfaceDefinition = (data: SaveInterfaceDefinitionRequestDto, params: RequestParams = {}) =>
    this.http.request<SaveInterfaceDefinitionDataDto, SaveInterfaceDefinitionErrorDto>({
      path: `/v1/interface`,
      method: 'POST',
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description register interface definition.
   *
   * @tags Interface Management
   * @name RegisterInterfaceDefinition
   * @summary Register Interface Definition
   * @request POST:/v1/interface/{resourceId}/register
   * @secure
   * @response `200` `RegisterInterfaceDefinitionDataDto` REGISTERED
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `409` `ErrorResponseDto` CONFLICT
   */
  registerInterfaceDefinition = (resourceId: number, params: RequestParams = {}) =>
    this.http.request<RegisterInterfaceDefinitionDataDto, RegisterInterfaceDefinitionErrorDto>({
      path: `/v1/interface/${resourceId}/register`,
      method: 'POST',
      secure: true,
      ...params,
    });
  /**
   * No description
   *
   * @tags Interface Management
   * @name RecoverInterfaceDefinition
   * @request PATCH:/v1/interface/{resourceId}/recover
   * @secure
   * @response `200` `RecoverInterfaceDefinitionDataDto` OK
   */
  recoverInterfaceDefinition = (resourceId: number, params: RequestParams = {}) =>
    this.http.request<RecoverInterfaceDefinitionDataDto, any>({
      path: `/v1/interface/${resourceId}/recover`,
      method: 'PATCH',
      secure: true,
      ...params,
    });
  /**
   * @description Validate a interface.
   *
   * @tags Interface Management
   * @name Validate1
   * @summary Validate interface
   * @request GET:/v1/interface/{resourceId}/validate
   * @secure
   * @response `200` `Validate1DataDto` OK
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `404` `ErrorResponseDto` NOT FOUND
   */
  validate1 = (resourceId: number, params: RequestParams = {}) =>
    this.http.request<Validate1DataDto, Validate1ErrorDto>({
      path: `/v1/interface/${resourceId}/validate`,
      method: 'GET',
      secure: true,
      ...params,
    });
}
