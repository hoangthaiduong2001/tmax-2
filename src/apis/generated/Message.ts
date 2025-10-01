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
  DeleteMessageDataDto,
  DeleteMessageErrorDto,
  ExcelConvertDataDto,
  ExcelConvertErrorDto,
  ExcelConvertPayloadDto,
  GetCommonMessageHierarchyDataDto,
  GetCommonMessageHierarchyErrorDto,
  GetCommonMessageHierarchyParamsDto,
  GetMessageDetailDataDto,
  GetMessageDetailErrorDto,
  GetMessageListPageDataDto,
  GetMessageListPageErrorDto,
  GetMessageListPageParamsDto,
  ImpactDataDto,
  ImpactErrorDto,
  RecoverMessageDataDto,
  RecoverMessageErrorDto,
  RegisterMessageDataDto,
  RegisterMessageErrorDto,
  SaveDataDto,
  SaveErrorDto,
  SaveMessageRequestDto,
  UpdateMessageDataDto,
  UpdateMessageErrorDto,
  UpdateMessageRequestDto,
  ValidateDataDto,
  ValidateErrorDto,
} from './data-contracts';
import { ContentType, HttpClient, RequestParams } from './http-client';

export class Message<SecurityDataType = unknown> {
  http: HttpClient<SecurityDataType>;

  constructor(http: HttpClient<SecurityDataType>) {
    this.http = http;
  }

  /**
   * @description Get message detail information.
   *
   * @tags Message
   * @name GetMessageDetail
   * @summary Message Details
   * @request GET:/v1/message/{resourceId}
   * @secure
   * @response `200` `GetMessageDetailDataDto` OK
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   */
  getMessageDetail = (resourceId: number, params: RequestParams = {}) =>
    this.http.request<GetMessageDetailDataDto, GetMessageDetailErrorDto>({
      path: `/v1/message/${resourceId}`,
      method: 'GET',
      secure: true,
      ...params,
    });
  /**
   * @description Update message.
   *
   * @tags Message
   * @name UpdateMessage
   * @summary Update Message
   * @request PUT:/v1/message/{resourceId}
   * @secure
   * @response `200` `UpdateMessageDataDto` UPDATED
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   */
  updateMessage = (resourceId: number, data: UpdateMessageRequestDto, params: RequestParams = {}) =>
    this.http.request<UpdateMessageDataDto, UpdateMessageErrorDto>({
      path: `/v1/message/${resourceId}`,
      method: 'PUT',
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description Delete message.
   *
   * @tags Message
   * @name DeleteMessage
   * @summary Delete Message
   * @request DELETE:/v1/message/{resourceId}
   * @secure
   * @response `204` `DeleteMessageDataDto` DELETED
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   */
  deleteMessage = (resourceId: number, params: RequestParams = {}) =>
    this.http.request<DeleteMessageDataDto, DeleteMessageErrorDto>({
      path: `/v1/message/${resourceId}`,
      method: 'DELETE',
      secure: true,
      ...params,
    });
  /**
   * @description Get message list page.
   *
   * @tags Message
   * @name GetMessageListPage
   * @summary Message List
   * @request GET:/v1/message
   * @secure
   * @response `200` `GetMessageListPageDataDto` OK
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   */
  getMessageListPage = (query: GetMessageListPageParamsDto, params: RequestParams = {}) =>
    this.http.request<GetMessageListPageDataDto, GetMessageListPageErrorDto>({
      path: `/v1/message`,
      method: 'GET',
      query: query,
      secure: true,
      ...params,
    });
  /**
   * @description Save new message or update SAVED state Message. If you want to update SAVED state Message, then you must fill up the resourceId field on SaveMessageRequest
   *
   * @tags Message
   * @name Save
   * @summary Save Message
   * @request POST:/v1/message
   * @secure
   * @response `200` `SaveDataDto` OK (updated)
   * @response `201` `MessageDetailDto` CREATED (created new message)
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   */
  save = (data: SaveMessageRequestDto, params: RequestParams = {}) =>
    this.http.request<SaveDataDto, SaveErrorDto>({
      path: `/v1/message`,
      method: 'POST',
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description Validate a message.
   *
   * @tags Message
   * @name Validate
   * @summary Validate Message
   * @request POST:/v1/message/{resourceId}/validate
   * @secure
   * @response `200` `ValidateDataDto` OK
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `404` `ErrorResponseDto` NOT FOUND
   */
  validate = (resourceId: number, params: RequestParams = {}) =>
    this.http.request<ValidateDataDto, ValidateErrorDto>({
      path: `/v1/message/${resourceId}/validate`,
      method: 'POST',
      secure: true,
      ...params,
    });
  /**
   * @description register new message.
   *
   * @tags Message
   * @name RegisterMessage
   * @summary Register Message
   * @request POST:/v1/message/{resourceId}/register
   * @secure
   * @response `200` `RegisterMessageDataDto` OK
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `404` `ErrorResponseDto` NOT FOUND
   * @response `409` `ErrorResponseDto` CONFLICT
   */
  registerMessage = (resourceId: number, params: RequestParams = {}) =>
    this.http.request<RegisterMessageDataDto, RegisterMessageErrorDto>({
      path: `/v1/message/${resourceId}/register`,
      method: 'POST',
      secure: true,
      ...params,
    });
  /**
   * @description Recover deleted message.
   *
   * @tags Message
   * @name Impact
   * @summary Message Impact
   * @request POST:/v1/message/{resourceId}/impact
   * @secure
   * @response `200` `ImpactDataDto` RECOVERED
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   */
  impact = (resourceId: number, params: RequestParams = {}) =>
    this.http.request<ImpactDataDto, ImpactErrorDto>({
      path: `/v1/message/${resourceId}/impact`,
      method: 'POST',
      secure: true,
      ...params,
    });
  /**
   * No description
   *
   * @tags Message
   * @name ExcelConvert
   * @summary Convert Excel Data into Message Fields
   * @request POST:/v1/message-field/excel
   * @secure
   * @response `200` `ExcelConvertDataDto` OK
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   * @response `409` `ErrorResponseDto` CONFLICT
   */
  excelConvert = (data: ExcelConvertPayloadDto, params: RequestParams = {}) =>
    this.http.request<ExcelConvertDataDto, ExcelConvertErrorDto>({
      path: `/v1/message-field/excel`,
      method: 'POST',
      body: data,
      secure: true,
      type: ContentType.FormData,
      ...params,
    });
  /**
   * @description Recover deleted message.
   *
   * @tags Message
   * @name RecoverMessage
   * @summary Message Recover
   * @request PATCH:/v1/message/{resourceId}/recover
   * @secure
   * @response `200` `RecoverMessageDataDto` RECOVERED
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   */
  recoverMessage = (resourceId: number, params: RequestParams = {}) =>
    this.http.request<RecoverMessageDataDto, RecoverMessageErrorDto>({
      path: `/v1/message/${resourceId}/recover`,
      method: 'PATCH',
      secure: true,
      ...params,
    });
  /**
   * @description Get Common message list.
   *
   * @tags Message
   * @name GetCommonMessageHierarchy
   * @summary Common Message Hierarchy by Business Code And Format
   * @request GET:/v1/common-message
   * @secure
   * @response `200` `GetCommonMessageHierarchyDataDto` OK
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   */
  getCommonMessageHierarchy = (query: GetCommonMessageHierarchyParamsDto, params: RequestParams = {}) =>
    this.http.request<GetCommonMessageHierarchyDataDto, GetCommonMessageHierarchyErrorDto>({
      path: `/v1/common-message`,
      method: 'GET',
      query: query,
      secure: true,
      ...params,
    });
}
