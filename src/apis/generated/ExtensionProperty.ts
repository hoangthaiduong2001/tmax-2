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
  CreateExtensionPropertyDataDto,
  CreateExtensionPropertyErrorDto,
  CreateExtensionPropertyRequestDto,
  DeleteExtensionPropertyDataDto,
  DeleteExtensionPropertyErrorDto,
  GetAllExtensionPropertyFieldListByTypeCombinationDataDto,
  GetAllExtensionPropertyFieldListByTypeCombinationErrorDto,
  GetAllExtensionPropertyFieldListByTypeCombinationParamsDto,
  GetExtensionPropertyByResourceIdDataDto,
  GetExtensionPropertyByResourceIdErrorDto,
  GetExtensionPropertyByTypeCombinationDataDto,
  GetExtensionPropertyByTypeCombinationErrorDto,
  GetExtensionPropertyByTypeCombinationParamsDto,
  GetExtensionPropertyListDataDto,
  GetExtensionPropertyListErrorDto,
  GetExtensionPropertyListParamsDto,
  UpdateExtensionPropertyDataDto,
  UpdateExtensionPropertyErrorDto,
  UpdateExtensionPropertyRequestDto,
} from './data-contracts';
import { ContentType, HttpClient, RequestParams } from './http-client';

export class ExtensionProperty<SecurityDataType = unknown> {
  http: HttpClient<SecurityDataType>;

  constructor(http: HttpClient<SecurityDataType>) {
    this.http = http;
  }

  /**
   * @description Get extension property detail info by resource id.
   *
   * @tags Extension Property
   * @name GetExtensionPropertyByResourceId
   * @summary Extension Property Details By Resource Id
   * @request GET:/v1/extension-property/{resourceId}
   * @secure
   * @response `200` `GetExtensionPropertyByResourceIdDataDto` OK
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   */
  getExtensionPropertyByResourceId = (resourceId: number, params: RequestParams = {}) =>
    this.http.request<GetExtensionPropertyByResourceIdDataDto, GetExtensionPropertyByResourceIdErrorDto>({
      path: `/v1/extension-property/${resourceId}`,
      method: 'GET',
      secure: true,
      ...params,
    });
  /**
   * @description Update extension property.
   *
   * @tags Extension Property
   * @name UpdateExtensionProperty
   * @summary Update Extension Property
   * @request PUT:/v1/extension-property/{resourceId}
   * @secure
   * @response `200` `UpdateExtensionPropertyDataDto` UPDATED
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   */
  updateExtensionProperty = (resourceId: number, data: UpdateExtensionPropertyRequestDto, params: RequestParams = {}) =>
    this.http.request<UpdateExtensionPropertyDataDto, UpdateExtensionPropertyErrorDto>({
      path: `/v1/extension-property/${resourceId}`,
      method: 'PUT',
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description Delete extension property.
   *
   * @tags Extension Property
   * @name DeleteExtensionProperty
   * @summary Delete Extension Property
   * @request DELETE:/v1/extension-property/{resourceId}
   * @secure
   * @response `204` `DeleteExtensionPropertyDataDto` DELETED
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   */
  deleteExtensionProperty = (resourceId: number, params: RequestParams = {}) =>
    this.http.request<DeleteExtensionPropertyDataDto, DeleteExtensionPropertyErrorDto>({
      path: `/v1/extension-property/${resourceId}`,
      method: 'DELETE',
      secure: true,
      ...params,
    });
  /**
   * @description Get extension property list.
   *
   * @tags Extension Property
   * @name GetExtensionPropertyList
   * @summary Extension Property List
   * @request GET:/v1/extension-property
   * @secure
   * @response `200` `GetExtensionPropertyListDataDto` OK
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   */
  getExtensionPropertyList = (query: GetExtensionPropertyListParamsDto, params: RequestParams = {}) =>
    this.http.request<GetExtensionPropertyListDataDto, GetExtensionPropertyListErrorDto>({
      path: `/v1/extension-property`,
      method: 'GET',
      query: query,
      secure: true,
      ...params,
    });
  /**
   * @description Create new extension property.
   *
   * @tags Extension Property
   * @name CreateExtensionProperty
   * @summary Create Extension Property
   * @request POST:/v1/extension-property
   * @secure
   * @response `201` `CreateExtensionPropertyDataDto` CREATED
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   */
  createExtensionProperty = (data: CreateExtensionPropertyRequestDto, params: RequestParams = {}) =>
    this.http.request<CreateExtensionPropertyDataDto, CreateExtensionPropertyErrorDto>({
      path: `/v1/extension-property`,
      method: 'POST',
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description Get extension property detail info by type combination.
   *
   * @tags Extension Property
   * @name GetExtensionPropertyByTypeCombination
   * @summary Extension Property Details By Type Combination
   * @request GET:/v1/extension-property/type-combination
   * @secure
   * @response `200` `GetExtensionPropertyByTypeCombinationDataDto` OK
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   */
  getExtensionPropertyByTypeCombination = (
    query: GetExtensionPropertyByTypeCombinationParamsDto,
    params: RequestParams = {},
  ) =>
    this.http.request<GetExtensionPropertyByTypeCombinationDataDto, GetExtensionPropertyByTypeCombinationErrorDto>({
      path: `/v1/extension-property/type-combination`,
      method: 'GET',
      query: query,
      secure: true,
      ...params,
    });
  /**
   * @description Get entire extension property field list by type combination.
   *
   * @tags Extension Property
   * @name GetAllExtensionPropertyFieldListByTypeCombination
   * @summary Entire Extension Property Fields By Type Combination
   * @request GET:/v1/extension-property/type-combination/entire-fields
   * @secure
   * @response `200` `GetAllExtensionPropertyFieldListByTypeCombinationDataDto` OK
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   */
  getAllExtensionPropertyFieldListByTypeCombination = (
    query: GetAllExtensionPropertyFieldListByTypeCombinationParamsDto,
    params: RequestParams = {},
  ) =>
    this.http.request<
      GetAllExtensionPropertyFieldListByTypeCombinationDataDto,
      GetAllExtensionPropertyFieldListByTypeCombinationErrorDto
    >({
      path: `/v1/extension-property/type-combination/entire-fields`,
      method: 'GET',
      query: query,
      secure: true,
      ...params,
    });
}
