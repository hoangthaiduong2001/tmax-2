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
  ApprovalContentRequestDto,
  ApproveDataDto,
  ApproveErrorDto,
  AssignDataDto,
  AssignErrorDto,
  AssignPayloadDto,
  CancelDataDto,
  CancelErrorDto,
  FindByResourceId1DataDto,
  FindByResourceId1ErrorDto,
  GetLatestByInterfaceResourceIdDataDto,
  GetLatestByInterfaceResourceIdErrorDto,
  ReAssignDataDto,
  ReAssignErrorDto,
  ReAssignPayloadDto,
  RejectDataDto,
  RejectErrorDto,
} from './data-contracts';
import { ContentType, HttpClient, RequestParams } from './http-client';

export class DeployApprovalDocumentManagement<SecurityDataType = unknown> {
  http: HttpClient<SecurityDataType>;

  constructor(http: HttpClient<SecurityDataType>) {
    this.http = http;
  }

  /**
   * @description Assign new deploy approval document.
   *
   * @tags Deploy Approval Document Management
   * @name Assign
   * @summary Assign Deploy Approval Document
   * @request POST:/v1/deploy-approval-document
   * @secure
   * @response `201` `AssignDataDto` CREATED
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `409` `ErrorResponseDto` CONFLICT
   */
  assign = (data: AssignPayloadDto, params: RequestParams = {}) =>
    this.http.request<AssignDataDto, AssignErrorDto>({
      path: `/v1/deploy-approval-document`,
      method: 'POST',
      body: data,
      secure: true,
      type: ContentType.FormData,
      ...params,
    });
  /**
   * @description reject approval
   *
   * @tags Deploy Approval Document Management
   * @name ReAssign
   * @summary Approval Reject
   * @request POST:/v1/deploy-approval-document/{resource-id}/reassign
   * @secure
   * @response `200` `ReAssignDataDto` REJECTED
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   * @response `409` `ErrorResponseDto` CONFLICT
   */
  reAssign = (resourceId: number, data: ReAssignPayloadDto, params: RequestParams = {}) =>
    this.http.request<ReAssignDataDto, ReAssignErrorDto>({
      path: `/v1/deploy-approval-document/${resourceId}/reassign`,
      method: 'POST',
      body: data,
      secure: true,
      type: ContentType.FormData,
      ...params,
    });
  /**
   * @description reject approval
   *
   * @tags Deploy Approval Document Management
   * @name Reject
   * @summary Approval Reject
   * @request PATCH:/v1/deploy-approval-document/{resource-id}/reject
   * @secure
   * @response `200` `RejectDataDto` REJECTED
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   * @response `409` `ErrorResponseDto` CONFLICT
   */
  reject = (resourceId: number, data: ApprovalContentRequestDto, params: RequestParams = {}) =>
    this.http.request<RejectDataDto, RejectErrorDto>({
      path: `/v1/deploy-approval-document/${resourceId}/reject`,
      method: 'PATCH',
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description cancel. retrieve your approve document
   *
   * @tags Deploy Approval Document Management
   * @name Cancel
   * @summary Approval cancel
   * @request PATCH:/v1/deploy-approval-document/{resource-id}/cancel
   * @secure
   * @response `200` `CancelDataDto` CANCELED
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   * @response `409` `ErrorResponseDto` CONFLICT
   */
  cancel = (resourceId: number, params: RequestParams = {}) =>
    this.http.request<CancelDataDto, CancelErrorDto>({
      path: `/v1/deploy-approval-document/${resourceId}/cancel`,
      method: 'PATCH',
      secure: true,
      ...params,
    });
  /**
   * @description reject approve
   *
   * @tags Deploy Approval Document Management
   * @name Approve
   * @summary Approval approve
   * @request PATCH:/v1/deploy-approval-document/{resource-id}/approve
   * @secure
   * @response `200` `ApproveDataDto` APPROVED
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   * @response `409` `ErrorResponseDto` CONFLICT
   */
  approve = (resourceId: number, data: ApprovalContentRequestDto, params: RequestParams = {}) =>
    this.http.request<ApproveDataDto, ApproveErrorDto>({
      path: `/v1/deploy-approval-document/${resourceId}/approve`,
      method: 'PATCH',
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description Latest Deploy approval Document detail of Interface
   *
   * @tags Deploy Approval Document Management
   * @name GetLatestByInterfaceResourceId
   * @summary Latest Deploy Approval Document of Interface
   * @request GET:/v1/interface/{resource-id}/deploy-approval-document
   * @secure
   * @response `200` `GetLatestByInterfaceResourceIdDataDto` OK
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `404` `ErrorResponseDto` NOT FOUND
   */
  getLatestByInterfaceResourceId = (resourceId: number, params: RequestParams = {}) =>
    this.http.request<GetLatestByInterfaceResourceIdDataDto, GetLatestByInterfaceResourceIdErrorDto>({
      path: `/v1/interface/${resourceId}/deploy-approval-document`,
      method: 'GET',
      secure: true,
      ...params,
    });
  /**
   * @description Deploy approval Document detail.
   *
   * @tags Deploy Approval Document Management
   * @name FindByResourceId1
   * @summary Deploy Approval Document Detail
   * @request GET:/v1/deploy-approval-document/{resource-id}
   * @secure
   * @response `200` `FindByResourceId1DataDto` OK
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `404` `ErrorResponseDto` NOT FOUND
   */
  findByResourceId1 = (resourceId: number, params: RequestParams = {}) =>
    this.http.request<FindByResourceId1DataDto, FindByResourceId1ErrorDto>({
      path: `/v1/deploy-approval-document/${resourceId}`,
      method: 'GET',
      secure: true,
      ...params,
    });
}
