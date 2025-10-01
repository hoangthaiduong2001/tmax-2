import { useMutation, UseMutationResult } from '@tanstack/react-query';

import { Authentication } from '@/apis/generated/Authentication';
import {
  SignInDataDto,
  SignInErrorDto,
  SignInRequestDto,
  SignOutDataDto,
  SignOutErrorDto,
} from '@/apis/generated/data-contracts';

import httpClient from '@/config/httpClient';

export const authApi = new Authentication(httpClient);

export const useSignIn = (): UseMutationResult<SignInDataDto, SignInErrorDto, SignInRequestDto> => {
  return useMutation({
    mutationFn: (payload: SignInRequestDto) => {
      return authApi.signIn(payload);
    },
  });
};

export const useSignOut = (): UseMutationResult<SignOutDataDto, SignOutErrorDto> => {
  return useMutation({
    mutationFn: () => {
      return authApi.signOut();
    },
  });
};
