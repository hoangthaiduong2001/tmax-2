import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { UseMutationResult } from '@tanstack/react-query';
import Cookie from 'js-cookie';

import { ErrorResponseDto, SignInRequestDto, TokenDto, UserDto } from '@/apis/generated/data-contracts';
import { useSignIn, useSignOut } from '@/apis/hooks/auth.hooks';
import { paths } from '@/routes/paths';
import { Alert } from '@/utils/alert';
import { tryCatch } from '@/utils/helpers/tryCatch';

import { clearPersistToken } from '@/config/storage';
import { USER_INFO_KEY } from '@/constants/authentication';

type UseAuthResponse = {
  user: UserDto | null;
  signIn: UseMutationResult<TokenDto, ErrorResponseDto, SignInRequestDto>;
  signOut: () => void;
  setUserInfo: (userInfo: UserDto) => void;
  isAuth: boolean;
};

export const useAuth = (): UseAuthResponse => {
  const [user, setUser] = useState<UserDto | null>(tryCatch(JSON.parse, null, Cookie.get(USER_INFO_KEY)));
  const navigate = useNavigate();

  const { mutate: signOutMutate } = useSignOut();

  const signIn = useSignIn();

  const setUserInfo = (userInfo: UserDto) => {
    setUser(userInfo);
  };

  const signOut = () => {
    signOutMutate(undefined, {
      onSettled: () => {
        clearPersistToken();
        setUser(null);
        navigate(paths.login);
        Alert('로그아웃되었습니다. 로그인 화면으로 이동합니다', 'Info');
      },
    });
  };

  return { user, signIn, signOut, setUserInfo, isAuth: !!user };
};
