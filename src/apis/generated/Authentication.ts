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
  RefreshTokenDataDto,
  RefreshTokenErrorDto,
  RefreshTokenPayloadDto,
  SignInDataDto,
  SignInErrorDto,
  SignInRequestDto,
  SignOutDataDto,
  SignOutErrorDto,
} from './data-contracts';
import { ContentType, HttpClient, RequestParams } from './http-client';

export class Authentication<SecurityDataType = unknown> {
  http: HttpClient<SecurityDataType>;

  constructor(http: HttpClient<SecurityDataType>) {
    this.http = http;
  }

  /**
   * @description token refresh request: http header of response contains access token/refresh token
   *
   * @tags Authentication
   * @name RefreshToken
   * @summary Token Refresh
   * @request POST:/v1/auth/token-refresh
   * @secure
   * @response `200` `RefreshTokenDataDto` TOKEN REFRESHED
   * @response `400` `ErrorResponseDto` BAD REQUEST
   */
  refreshToken = (data: RefreshTokenPayloadDto, params: RequestParams = {}) =>
    this.http.request<RefreshTokenDataDto, RefreshTokenErrorDto>({
      path: `/v1/auth/token-refresh`,
      method: 'POST',
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description sign out request
   *
   * @tags Authentication
   * @name SignOut
   * @summary Sign Out
   * @request POST:/v1/auth/sign-out
   * @secure
   * @response `204` `SignOutDataDto` SIGN OUT SUCCESS
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   */
  signOut = (params: RequestParams = {}) =>
    this.http.request<SignOutDataDto, SignOutErrorDto>({
      path: `/v1/auth/sign-out`,
      method: 'POST',
      secure: true,
      ...params,
    });
  /**
   * @description sign in request: http header of response contains access token/refresh token
   *
   * @tags Authentication
   * @name SignIn
   * @summary Sign In
   * @request POST:/v1/auth/sign-in
   * @secure
   * @response `200` `SignInDataDto` LOGIN SUCCESS
   * @response `400` `ErrorResponseDto` BAD REQUEST
   * @response `401` `ErrorResponseDto` UNAUTHORIZED
   */
  signIn = (data: SignInRequestDto, params: RequestParams = {}) =>
    this.http.request<SignInDataDto, SignInErrorDto>({
      path: `/v1/auth/sign-in`,
      method: 'POST',
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
}
