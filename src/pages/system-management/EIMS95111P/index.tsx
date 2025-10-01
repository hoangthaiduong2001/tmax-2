import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import { Button } from '@mui/material';

import PageTitle from '@/components/molecules/pageTitle';
import Header from '@/components/organisms/header';

import {
  CreateDeploySystemRequestDto,
  CreateDeploySystemRequestTypeEnum,
  DeploySystemTypeEnum,
} from '@/apis/generated/data-contracts';
import { useCreateDeploySystem } from '@/apis/hooks/deploy.hooks';
import { CheckIcon } from '@/assets/icons';
import FormDeployServer from '@/pages/system-management/EIMS95111P/components/form';
import { CodeErrorDuplicateEnum, createDeploySystemBreadcrumbs } from '@/pages/system-management/EIMS95111P/const';
import { DeploySystemModel } from '@/pages/system-management/EIMS95111P/model';
import { DeploySystemDto, DeploySystemInitValues } from '@/pages/system-management/EIMS95111P/type';
import { paths } from '@/routes/paths';
import { Alert } from '@/utils/alert';
import { convertBooleanString } from '@/utils/helpers/format';
import { useGetOptionsByCommonCode } from '@/utils/hooks/useGetOptionsByCommonCode';

import { BooleanString } from '@/constants/enum';
import { notificationMessages } from '@/constants/message';
import { PageActionsWrapper } from '@/styled/components';
import { ECommonCodeByCode } from '@/types/common';

const resolver = classValidatorResolver(DeploySystemModel);

const CreateDeploySystem = () => {
  const navigate = useNavigate();

  const getIdLinkedServer = useGetOptionsByCommonCode({
    code: ECommonCodeByCode.INTERFACE_TYPE,
    useDefaultError: true,
    labelName: 'name',
    valueName: 'code',
  });

  const formCreate = useForm<DeploySystemInitValues>({
    resolver: resolver,
    values: {
      inUse: BooleanString.TRUE,
      urls: [],
      deployServerCode: '',
      type: DeploySystemTypeEnum.LINK_SYSTEM,
      businessSystemCodes: [],
      linkSystemCode: getIdLinkedServer?.[0]?.value,
      validLinkSystemType: true,
      validBusinessSystemType: true,
    },
  });

  const {
    handleSubmit,
    formState: { isDirty },
  } = formCreate;

  const { mutate: createDeploySystem } = useCreateDeploySystem();

  const handleSubmitForm = (values: DeploySystemDto) => {
    const createDeploySystemPayload: CreateDeploySystemRequestDto = {
      type: CreateDeploySystemRequestTypeEnum[values.type] || '',
      inUse: convertBooleanString(values.inUse?.toString()),
      deployServerCode: String(values.deployServerCode || ''),
      validBusinessSystemType: values.validBusinessSystemType,
      validLinkSystemType: values.validLinkSystemType,
      urls: values.urls || [],
    };
    if (values.type === DeploySystemTypeEnum.BUSINESS_SYSTEM) {
      createDeploySystemPayload.businessSystemCodes = values.businessSystemCodes;
    } else if (values.type === DeploySystemTypeEnum.LINK_SYSTEM) {
      createDeploySystemPayload.linkSystemCode = values?.linkSystemCode ? String(values.linkSystemCode) : undefined;
    }
    createDeploySystem(createDeploySystemPayload, {
      onSuccess: () => {
        Alert(notificationMessages.createSuccess, 'Info');
        navigate(paths.system.deploySystem.index);
      },
      onError: (res) => {
        if (res?.args) {
          const messageDefault = res.message;
          const messageDuplicate = (res.args as { errorCode: string }[])
            .map((el) => el.errorCode)
            .some(
              (errorCode) =>
                errorCode === CodeErrorDuplicateEnum.DEP_014 || errorCode === CodeErrorDuplicateEnum.DEP_012
            )
            ? '이미 등록된 배포서버입니다.'
            : messageDefault;
          Alert(messageDuplicate || 'Something went wrong', 'Severe');
        }
      },
    });
  };

  return (
    <>
      <Header>
        <PageTitle
          breadcrumbs={createDeploySystemBreadcrumbs}
          title="배포 시스템 관리 등록"
        />
        <PageActionsWrapper>
          <Button
            variant="contained"
            startIcon={<CheckIcon />}
            size="large"
            disabled={!isDirty}
            type="submit"
            onClick={handleSubmit(handleSubmitForm)}
          >
            등록하기
          </Button>
        </PageActionsWrapper>
      </Header>
      <FormDeployServer formControl={formCreate} />
    </>
  );
};
export default CreateDeploySystem;
