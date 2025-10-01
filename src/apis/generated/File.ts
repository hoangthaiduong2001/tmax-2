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
  DownloadDataDto,
  DownloadErrorDto,
  FileUploadDataDto,
  FileUploadErrorDto,
  FileUploadPayloadDto,
} from './data-contracts';
import { ContentType, HttpClient, RequestParams } from './http-client';

export class File<SecurityDataType = unknown> {
  http: HttpClient<SecurityDataType>;

  constructor(http: HttpClient<SecurityDataType>) {
    this.http = http;
  }

  /**
   * @description Upload file.
   *
   * @tags File
   * @name FileUpload
   * @summary Upload File
   * @request POST:/v1/file
   * @secure
   * @response `200` `FileUploadDataDto` Uploaded
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `500` `ErrorResponseDto` INTERNAL SERVER ERROR
   */
  fileUpload = (data: FileUploadPayloadDto, params: RequestParams = {}) =>
    this.http.request<FileUploadDataDto, FileUploadErrorDto>({
      path: `/v1/file`,
      method: 'POST',
      body: data,
      secure: true,
      type: ContentType.FormData,
      ...params,
    });
  /**
   * @description Download file.
   *
   * @tags File
   * @name Download
   * @summary Download File
   * @request GET:/v1/file/{resource-id}
   * @secure
   * @response `200` `DownloadDataDto` OK. Requested file start to be downloaded
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   * @response `404` `ErrorResponseDto` NOT FOUND
   * @response `500` `ErrorResponseDto` INTERNAL SERVER ERROR
   */
  download = (resourceId: number, params: RequestParams = {}) =>
    this.http.request<DownloadDataDto, DownloadErrorDto>({
      path: `/v1/file/${resourceId}`,
      method: 'GET',
      secure: true,
      ...params,
    });
}
