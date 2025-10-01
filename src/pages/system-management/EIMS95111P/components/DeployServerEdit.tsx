import { useRef } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';

import { DeleteOutline, SaveAsOutlined } from '@mui/icons-material';
import { Button } from '@mui/material';

import PageTitle from '@/components/molecules/pageTitle';
import Header from '@/components/organisms/header';
import ConfirmModal from '@/components/organisms/modals/ConfirmModal';

import {
  DeploySystemTypeEnum,
  UpdateDeploySystemRequestDto,
  UpdateDeploySystemRequestTypeEnum,
} from '@/apis/generated/data-contracts';
import {
  useDeleteDeployServer,
  useGetDeploySystemByResourceId,
  useUpdateDeploySystem,
} from '@/apis/hooks/deploy.hooks';
import FormDeployServer from '@/pages/system-management/EIMS95111P/components/form';
import { updateDeployServerBreadcrumbs } from '@/pages/system-management/EIMS95111P/const';
import { DeploySystemDto, DeploySystemInitValues } from '@/pages/system-management/EIMS95111P/type';
import { paths } from '@/routes/paths';
import { Alert } from '@/utils/alert';
import { convertBooleanString } from '@/utils/helpers/format';

import { PageActionsWrapper } from '@/styled/components';
import { IDialogBaseRef } from '@/types/common';

const DeploySystemEdit = () => {
  const confirmModalRef = useRef<IDialogBaseRef>(null);
  const navigate = useNavigate();
  const { id } = useParams();

  const { data } = useGetDeploySystemByResourceId({
    resourceId: Number(id),
    onError: () => {
      Alert(`Not Found Data With Resource ID: ${id}`, 'Warning');

      navigate(paths.system.deploySystem.index, {
        replace: true,
      });
    },
  });

  const formUpdate = useForm<DeploySystemInitValues>({
    values: {
      inUse: data?.inUse?.toString(),
      urls: data?.urls,
      deployServerCode: data?.deployServerCode,
      inputDeployServerCode: data?.deployServerCodeName,
      type: data?.type || DeploySystemTypeEnum.LINK_SYSTEM,
      businessSystemCodes: data?.businessSystemCodes,
      inputBusinessSystem: data?.businessSystemCodeNames,
      linkSystemCode: data?.linkSystemCode,
      validLinkSystemType: true,
      validBusinessSystemType: true,
    },
  });

  const {
    handleSubmit,
    formState: { isDirty },
  } = formUpdate;

  const { mutate: updateDeploySystem } = useUpdateDeploySystem({ resourceId: Number(id) });
  const { mutate: deleteDeployServer } = useDeleteDeployServer();

  const handleUpdateDeployServer = (values: DeploySystemDto) => {
    const updateDeploySystemPayload: UpdateDeploySystemRequestDto = {
      type: values?.type as unknown as UpdateDeploySystemRequestTypeEnum,
      inUse: convertBooleanString(values.inUse?.toString()),
      deployServerCode: values.deployServerCode || '',
      urls: values.urls as [],
    };
    if (values?.type === DeploySystemTypeEnum.BUSINESS_SYSTEM) {
      updateDeploySystemPayload.businessSystemCodes = values.businessSystemCodes;
    } else if (values?.type === DeploySystemTypeEnum.LINK_SYSTEM) {
      updateDeploySystemPayload.linkSystemCode = values?.linkSystemCode ? String(values.linkSystemCode) : undefined;
    }
    updateDeploySystem(updateDeploySystemPayload, {
      onSuccess: () => {
        Alert('업데이트 완료', 'Info');
        navigate(paths.system.deploySystem.index);
      },
      onError: (res) => {
        Alert(res.message || 'Something went wrong', 'Severe');
      },
    });
  };

  const handleDeleteDeployServer = () => {
    confirmModalRef.current?.show(() => {
      deleteDeployServer(Number(id), {
        onSuccess: () => {
          Alert('삭제가 완료되었습니다.', 'Info');
          navigate(paths.system.deploySystem.index);
        },
        onError: (res) => {
          Alert(res.message || '문제가 발생했습니다.', 'Severe');
        },
      });
    });
  };

  return (
    <>
      <Header>
        <PageTitle
          breadcrumbs={updateDeployServerBreadcrumbs}
          title="배포 시스템 관리 편집"
        />
        <PageActionsWrapper>
          <Button
            variant="contained"
            startIcon={<DeleteOutline />}
            size="large"
            color="error"
            onClick={handleDeleteDeployServer}
          >
            삭제하기
          </Button>

          <Button
            variant="contained"
            startIcon={<SaveAsOutlined />}
            size="large"
            disabled={!isDirty}
            onClick={handleSubmit(handleUpdateDeployServer)}
          >
            저장하기
          </Button>
        </PageActionsWrapper>
      </Header>
      <FormDeployServer formControl={formUpdate} />
      <ConfirmModal
        size="xs"
        ref={confirmModalRef}
        title="삭제하시겠습니까?"
        submitLabel="삭제"
        submitColor="error"
      >
        배포 시스템을 삭제하시겠습니까? <br />
        삭제한 배포 시스템은 되돌릴 수 없습니다.
      </ConfirmModal>
    </>
  );
};
export default DeploySystemEdit;
