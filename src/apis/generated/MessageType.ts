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
  CreateMessageTypeDataDto,
  CreateMessageTypeErrorDto,
  CreateMessageTypeRequestDto,
  DeleteMessageTypeDataDto,
  DeleteMessageTypeErrorDto,
  GetMessageTypeByCodeDataDto,
  GetMessageTypeByCodeErrorDto,
  GetMessageTypeByResourceIdDataDto,
  GetMessageTypeByResourceIdErrorDto,
  GetMessageTypeCodeListDataDto,
  GetMessageTypeCodeListErrorDto,
  GetMessageTypeInfoListDataDto,
  GetMessageTypeInfoListErrorDto,
  GetMessageTypeInfoListParamsDto,
  UpdateMessageTypeDataDto,
  UpdateMessageTypeErrorDto,
  UpdateMessageTypeRequestDto,
} from './data-contracts';
import { ContentType, HttpClient, RequestParams } from './http-client';

export class MessageType<SecurityDataType = unknown> {
  http: HttpClient<SecurityDataType>;

  constructor(http: HttpClient<SecurityDataType>) {
    this.http = http;
  }

  /**
   * @description Get message type detail information by resource id.
   *
   * @tags Message Type
   * @name GetMessageTypeByResourceId
   * @summary Message Type Details
   * @request GET:/v1/message-type/{resourceId}
   * @secure
   * @response `200` `GetMessageTypeByResourceIdDataDto` OK
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   */
  getMessageTypeByResourceId = (resourceId: number, params: RequestParams = {}) =>
    this.http.request<GetMessageTypeByResourceIdDataDto, GetMessageTypeByResourceIdErrorDto>({
      path: `/v1/message-type/${resourceId}`,
      method: 'GET',
      secure: true,
      ...params,
    });
  /**
   * @description Update message type.
   *
   * @tags Message Type
   * @name UpdateMessageType
   * @summary Update Message Type
   * @request PUT:/v1/message-type/{resourceId}
   * @secure
   * @response `200` `UpdateMessageTypeDataDto` UPDATED
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   */
  updateMessageType = (resourceId: number, data: UpdateMessageTypeRequestDto, params: RequestParams = {}) =>
    this.http.request<UpdateMessageTypeDataDto, UpdateMessageTypeErrorDto>({
      path: `/v1/message-type/${resourceId}`,
      method: 'PUT',
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description Delete message type.
   *
   * @tags Message Type
   * @name DeleteMessageType
   * @summary Delete Message Type
   * @request DELETE:/v1/message-type/{resourceId}
   * @secure
   * @response `204` `DeleteMessageTypeDataDto` DELETED
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   */
  deleteMessageType = (resourceId: number, params: RequestParams = {}) =>
    this.http.request<DeleteMessageTypeDataDto, DeleteMessageTypeErrorDto>({
      path: `/v1/message-type/${resourceId}`,
      method: 'DELETE',
      secure: true,
      ...params,
    });
  /**
   * @description Get message type list.
   *
   * @tags Message Type
   * @name GetMessageTypeInfoList
   * @summary Message Type List
   * @request GET:/v1/message-type
   * @secure
   * @response `200` `GetMessageTypeInfoListDataDto` OK
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   */
  getMessageTypeInfoList = (query: GetMessageTypeInfoListParamsDto, params: RequestParams = {}) =>
    this.http.request<GetMessageTypeInfoListDataDto, GetMessageTypeInfoListErrorDto>({
      path: `/v1/message-type`,
      method: 'GET',
      query: query,
      secure: true,
      ...params,
    });
  /**
   * @description Create new message type.
   *
   * @tags Message Type
   * @name CreateMessageType
   * @summary Create Message Type
   * @request POST:/v1/message-type
   * @secure
   * @response `201` `CreateMessageTypeDataDto` CREATED
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   */
  createMessageType = (data: CreateMessageTypeRequestDto, params: RequestParams = {}) =>
    this.http.request<CreateMessageTypeDataDto, CreateMessageTypeErrorDto>({
      path: `/v1/message-type`,
      method: 'POST',
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description Get message type code list.
   *
   * @tags Message Type
   * @name GetMessageTypeCodeList
   * @summary Message Type Code List
   * @request GET:/v1/message-type/registered/code-list
   * @secure
   * @response `200` `GetMessageTypeCodeListDataDto` OK
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   */
  getMessageTypeCodeList = (params: RequestParams = {}) =>
    this.http.request<GetMessageTypeCodeListDataDto, GetMessageTypeCodeListErrorDto>({
      path: `/v1/message-type/registered/code-list`,
      method: 'GET',
      secure: true,
      ...params,
    });
  /**
   * @description Get message type detail information by code.
   *
   * @tags Message Type
   * @name GetMessageTypeByCode
   * @summary Message Type Details
   * @request GET:/v1/message-type/code/{code}
   * @secure
   * @response `200` `GetMessageTypeByCodeDataDto` OK
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   */
  getMessageTypeByCode = (code: string, params: RequestParams = {}) =>
    this.http.request<GetMessageTypeByCodeDataDto, GetMessageTypeByCodeErrorDto>({
      path: `/v1/message-type/code/${code}`,
      method: 'GET',
      secure: true,
      ...params,
    });
}
