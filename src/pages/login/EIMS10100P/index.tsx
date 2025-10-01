import { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useNavigate, useSearchParams } from 'react-router-dom';

import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import { Checkbox } from '@mui/material';
import { IsNotEmpty } from 'class-validator';
import Cookie from 'js-cookie';

import CommonTextField from '@/components/atoms/input/CommonTextField';
import Loader from '@/components/atoms/loading';

import { UserDto } from '@/apis/generated/data-contracts';
import { KeyIcon, UserIcon } from '@/assets/icons';
import { TmaxLogo } from '@/assets/images';
import {
  StyledCaption,
  StyledCheckbox,
  StyledCopyright,
  StyledForm,
  StyledFormPaperWrapper,
  StyledLogin,
  StyledLoginWrapper,
  StyledSubmitButton,
  StyledTitle,
} from '@/pages/login/EIMS10100P/styled';
import { paths } from '@/routes/paths';
import { Alert } from '@/utils/alert';
import { useAuth } from '@/utils/hooks/useAuth';

import { clearPersistToken, persistToken } from '@/config/storage';
import { SAVE_ID_KEY } from '@/constants/authentication';
import { COOKIE_EXPIRE_TIME_ONE_YEAR } from '@/constants/common';

class LoginModel {
  @IsNotEmpty({ message: '올바른 ID(또는 사번, 이름)를 입력하세요.' })
  id: string;

  @IsNotEmpty({ message: '올바른 비밀번호를 입력하세요.' })
  password: string;

  isSaveId: boolean;
}

const resolver = classValidatorResolver(LoginModel);

const Login = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const {
    signIn: { isLoading, mutate },
    setUserInfo,
  } = useAuth();

  const {
    control,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm({
    resolver,
    values: {
      id: Cookie.get(SAVE_ID_KEY) || '',
      password: '',
      isSaveId: true,
    },
  });

  const handleSubmitForm = handleSubmit((values: LoginModel) => {
    if (values.isSaveId) {
      Cookie.set(SAVE_ID_KEY, values.id, { expires: COOKIE_EXPIRE_TIME_ONE_YEAR });
    } else {
      Cookie.remove(SAVE_ID_KEY);
    }

    mutate(values, {
      onSuccess: (res) => {
        persistToken(res);
        setUserInfo(res.user as UserDto);

        const redirectParam = searchParams.get('redirect');

        if (redirectParam) {
          navigate(redirectParam);
        } else {
          navigate(paths.dashboard.index);
        }
      },
      onError: (err) => {
        if (err.errorCode === 'USR_001' && !!err.message) {
          setError('id', { message: ' ' });
          setError('password', { message: '사용자ID 또는 패스워드가 잘못되었습니다.' });
          return;
        }
        if (err.errorCode === 'USR_006' && !!err.message) {
          setError('id', { message: ' ' });
          setError('password', { message: '미사용중인 사용자 입니다.' });
          return;
        }
        if (err.errorCode === 'USR_005' && !!err.message) {
          setError('id', { message: ' ' });
          setError('password', { message: '잠금처리된 사용자 입니다.' });
          return;
        }

        if (err.message) {
          Alert(err.message || 'Something went wrong!', 'Severe');
        }
      },
    });
  });

  useEffect(() => {
    clearPersistToken();
  }, []);

  return (
    <StyledLoginWrapper>
      <StyledLogin>
        <TmaxLogo />
        <StyledTitle variant="h1">AnyMessage</StyledTitle>
        <StyledFormPaperWrapper>
          <StyledForm
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmitForm();
            }}
          >
            <Controller
              name="id"
              control={control}
              render={({ field: { onChange, value } }) => (
                <CommonTextField
                  value={value}
                  onChange={(value) => {
                    onChange(value);
                    clearErrors('password');
                  }}
                  placeholder="ID"
                  startAdornmentChildren={<UserIcon />}
                  errorMessage={errors.id?.message || ''}
                />
              )}
            />
            <Controller
              name="password"
              control={control}
              render={({ field: { onChange, value } }) => (
                <CommonTextField
                  type="password"
                  value={value}
                  onChange={(value) => {
                    onChange(value);
                    clearErrors('id');
                  }}
                  placeholder="Password"
                  startAdornmentChildren={<KeyIcon />}
                  errorMessage={errors.password?.message || ''}
                />
              )}
            />
            <Controller
              name="isSaveId"
              control={control}
              render={({ field: { onChange, value } }) => (
                <StyledCheckbox
                  control={
                    <Checkbox
                      checked={value}
                      onChange={onChange}
                    />
                  }
                  label="아이디 저장"
                />
              )}
            />
            <StyledSubmitButton
              type="submit"
              disabled={isLoading}
            >
              {isLoading ? <Loader /> : 'Login'}
            </StyledSubmitButton>
          </StyledForm>
        </StyledFormPaperWrapper>
        <StyledCaption>
          계정관련 문제발생시 담당자에게 문의 해주세요. <br /> 담당자: 김신한
        </StyledCaption>
        <StyledCopyright>Copyrightⓒ 2023. TmaxSoft, All Rights Reserved.</StyledCopyright>
      </StyledLogin>
    </StyledLoginWrapper>
  );
};

export default Login;
