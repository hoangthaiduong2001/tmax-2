import { AxiosError, AxiosResponse, InternalAxiosRequestConfig } from 'axios';

import { Authentication } from '@/apis/generated/Authentication';
import { ErrorResponseDto, TokenDto } from '@/apis/generated/data-contracts';
import { ContentType, HttpClient } from '@/apis/generated/http-client';
import { paths } from '@/routes/paths';
import { Alert } from '@/utils/alert';

import { clearAccessToken, clearPersistToken, getAccessToken, getRefreshToken, persistToken } from '@/config/storage';
import { AUTHENTICATION } from '@/constants/endpoints';
import { tokenExpiredCode } from '@/constants/httpErrorCode';
import { IPlainObject } from '@/types/common';

const httpClient = new HttpClient({
  baseURL: import.meta.env.VITE_API_URL,
});

let refreshTokenPromise: Promise<TokenDto | undefined> | null;

const clearPromise = () => (refreshTokenPromise = null);

let isNavigatingLoginPage = false;

const clearCacheAndNavigateToLoginPage = (error: AxiosError) => {
  //Prevent navigate and show alert multiple time
  if (isNavigatingLoginPage) {
    return;
  }

  isNavigatingLoginPage = true;

  setTimeout(() => {
    isNavigatingLoginPage = false;
  }, 1000);

  clearPersistToken();

  //TODO: Using navigate from react router instead of hardcode with hash router
  window.location.href = '/#' + paths.login;

  Alert('Token expired, please login again', 'Severe');
  console.log(error);
};

const refreshTokenFn = async (): Promise<TokenDto | undefined> => {
  const { token } = getRefreshToken();

  try {
    const authApi = new Authentication(httpClient);
    const res = await authApi.refreshToken(token, { type: ContentType.Text });

    persistToken(res);

    return res;
  } catch (error) {
    clearCacheAndNavigateToLoginPage(error as AxiosError);
  }
};

httpClient.instance.interceptors.request.use(async (config) => {
  config.paramsSerializer = {
    indexes: null,
  };

  const { token } = getAccessToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

httpClient.instance.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },

  async (error: AxiosError): Promise<ErrorResponseDto | undefined> => {
    const errorStatusCode = error.response?.status;

    if ((errorStatusCode === 401 || errorStatusCode === 403) && !error.config?.url?.includes(AUTHENTICATION.signIn)) {
      if ((error.response?.data as IPlainObject)?.errorCode === tokenExpiredCode) {
        if (!refreshTokenPromise) {
          clearAccessToken();

          refreshTokenPromise = refreshTokenFn().finally(clearPromise);
        }

        const result = await refreshTokenPromise;

        if (result?.accessToken) {
          const originalConfig: InternalAxiosRequestConfig = error.config as InternalAxiosRequestConfig;

          originalConfig.headers.Authorization = `Bearer ${result.accessToken}`;

          return httpClient.instance({ ...originalConfig });
        }
      } else {
        clearCacheAndNavigateToLoginPage(error);
      }
    }

    return Promise.reject(error.response?.data || error);
  }
);

export default httpClient;
