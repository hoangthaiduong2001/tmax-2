import dayjs from 'dayjs';
import Cookie from 'js-cookie';

import { TokenDto, UserDto } from '@/apis/generated/data-contracts';
import { tryCatch } from '@/utils/helpers/tryCatch';

import { ACCESS_TOKEN_KEY, REFRESH_TOKEN_KEY, USER_INFO_KEY } from '@/constants/authentication';
import { COOKIE_EXPIRE_TIME } from '@/constants/common';
import { TToken } from '@/types/auth';

export const persistToken = (data: TokenDto): void => {
  const now = dayjs();
  const accessToken: TToken = {
    token: data.accessToken,
    expiredIn: now.add(data.accessTokenExpiresIn, 'second').unix(),
  };
  const refreshToken: TToken = {
    token: data.refreshToken,
    expiredIn: now.add(data.refreshTokenExpiresIn, 'second').unix(),
  };

  Cookie.set(ACCESS_TOKEN_KEY, JSON.stringify(accessToken), { expires: COOKIE_EXPIRE_TIME });
  Cookie.set(REFRESH_TOKEN_KEY, JSON.stringify(refreshToken), { expires: COOKIE_EXPIRE_TIME });

  const userInfo = data.user;
  if (userInfo) {
    Cookie.set(USER_INFO_KEY, JSON.stringify(userInfo), { expires: COOKIE_EXPIRE_TIME });
  }
};

export const getAccessToken = (): TToken => {
  const token = tryCatch(JSON.parse, { accessToken: '', expiredIn: '' }, Cookie.get(ACCESS_TOKEN_KEY));
  return token;
};

export const getRefreshToken = (): TToken => {
  const token = tryCatch(JSON.parse, { accessToken: '', expiredIn: '' }, Cookie.get(REFRESH_TOKEN_KEY));
  return token;
};

export const getUserInfo = (): UserDto => {
  const userInfo = tryCatch(JSON.parse, null, Cookie.get(USER_INFO_KEY));

  return userInfo;
};

export const clearAccessToken = () => {
  Cookie.remove(ACCESS_TOKEN_KEY);
};

export const clearRefreshToken = () => {
  Cookie.remove(REFRESH_TOKEN_KEY);
};

export const clearPersistToken = (): void => {
  Cookie.remove(ACCESS_TOKEN_KEY);
  Cookie.remove(REFRESH_TOKEN_KEY);
  Cookie.remove(USER_INFO_KEY);
};
