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

import { GetInterfaceStatisticDataDto, GetInterfaceStatisticErrorDto } from './data-contracts';
import { HttpClient, RequestParams } from './http-client';

export class DashboardController<SecurityDataType = unknown> {
  http: HttpClient<SecurityDataType>;

  constructor(http: HttpClient<SecurityDataType>) {
    this.http = http;
  }

  /**
   * @description interface statistics for dashboard
   *
   * @tags dashboard-controller
   * @name GetInterfaceStatistic
   * @summary dashboard - interface statistics
   * @request GET:/v1/dashboard/statistics
   * @secure
   * @response `200` `GetInterfaceStatisticDataDto` OK
   * @response `403` `ErrorResponseDto` FORBIDDEN
   */
  getInterfaceStatistic = (params: RequestParams = {}) =>
    this.http.request<GetInterfaceStatisticDataDto, GetInterfaceStatisticErrorDto>({
      path: `/v1/dashboard/statistics`,
      method: 'GET',
      secure: true,
      ...params,
    });
}
