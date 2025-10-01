import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import { Check } from '@mui/icons-material';
import { Button } from '@mui/material';

import PageTitle from '@/components/molecules/pageTitle';
import Header from '@/components/organisms/header';

import { RegisterUserRequestDto, UpdateUser2ErrorDto } from '@/apis/generated/data-contracts';
import { useCreateUser } from '@/apis/hooks/user.hooks';
import { userCreateBreadcrumbs, userFormDefaultValues } from '@/pages/user-manage/EIMS90102P/const';
import { UserModel } from '@/pages/user-manage/EIMS90102P/models';
import UserForm from '@/pages/user-manage/SharedComponents/UserForm';
import { paths } from '@/routes/paths';
import { Alert } from '@/utils/alert';
import { convertBooleanString } from '@/utils/helpers/format';

import { PageActionsWrapper, PageContentWrapper } from '@/styled/components';

const resolver = classValidatorResolver(UserModel);

const UserCreate = () => {
  const navigate = useNavigate();

  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm({ resolver, defaultValues: userFormDefaultValues });

  const formValue = watch();

  const isDisabledButton =
    !formValue.id || !formValue.password || !formValue.confirmPassword || !formValue.name || !formValue.email;

  const { mutate: createUserMutate } = useCreateUser();

  const onSubmitForm = (values: UserModel) => {
    const { inUse, isLocked } = values;
    const payload: RegisterUserRequestDto = {
      ...values,
      inUse: convertBooleanString(inUse),
      isLocked: convertBooleanString(isLocked),
    };
    createUserMutate(payload, {
      onSuccess: () => {
        Alert('등록이 완료되었습니다', 'Info');
        navigate(paths.user.index);
      },
      onError: (res: UpdateUser2ErrorDto) => {
        Alert(res.message as string, 'Warning');
      },
    });
  };

  return (
    <>
      <Header>
        <PageTitle
          breadcrumbs={userCreateBreadcrumbs}
          title="사용자 등록"
        />
        <PageActionsWrapper>
          <Button
            variant="contained"
            startIcon={<Check />}
            size="large"
            onClick={handleSubmit(onSubmitForm)}
            disabled={isDisabledButton}
          >
            등록하기
          </Button>
        </PageActionsWrapper>
      </Header>

      <PageContentWrapper>
        <UserForm
          control={control}
          errors={errors}
        />
      </PageContentWrapper>
    </>
  );
};

export default UserCreate;
