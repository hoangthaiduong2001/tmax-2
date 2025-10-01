import { useMemo } from 'react';
import { useFormContext } from 'react-hook-form';
import { Params, useNavigate } from 'react-router-dom';

import { DeleteOutline, SaveAsOutlined } from '@mui/icons-material';
import { Button } from '@mui/material';

import PageTitle from '@/components/molecules/pageTitle';
import Header from '@/components/organisms/header';

import { GetInterfaceDefinitionByResourceIdDataDto } from '@/apis/generated/data-contracts';
import {
  useDeleteInterface,
  useRegistInterface,
  useSaveInterface,
  useUpdateInterface,
} from '@/apis/hooks/interface.hooks';
import { CheckIcon } from '@/assets/icons';
import { interfaceCreateBreadcrumbs, interfaceEditBreadcrumbs } from '@/pages/interface/EIMS50100P/constant';
import { RequestInterfaceModel } from '@/pages/interface/EIMS50100P/model';
import { IControl, InterfaceModel, triggerModel } from '@/pages/interface/EIMS50100P/type';
import { paths } from '@/routes/paths';
import { Alert } from '@/utils/alert';

import { errorMessages } from '@/constants/errorMessage';
import { PageActionsWrapper } from '@/styled/components';

const PageHeader = ({
  controlForm,
  interfaceDetail,
  params,
  onErrorRegister,
}: IControl & {
  interfaceDetail: GetInterfaceDefinitionByResourceIdDataDto;
} & {
  params: Readonly<Params<string>>;
}) => {
  const navigate = useNavigate();
  const triggerControlForm = useFormContext<triggerModel>();

  const { mutate: saveInterfaceExecute } = useSaveInterface();
  const { mutate: registerInterfaceExecute } = useRegistInterface();
  const { mutate: updateInterfaceExecute } = useUpdateInterface();
  const { mutate: deleteInterfaceExecute } = useDeleteInterface();

  const refetchMappingKey = triggerControlForm.watch('mappingRefetchKey');

  const onSubmitForm = (values: InterfaceModel) => {
    const data: RequestInterfaceModel = { ...values, resourceId: Number(params.id) };

    interfaceDetail && interfaceDetail.state === 'REGISTERED'
      ? updateInterfaceExecute(data, {
          onSuccess(data) {
            if (data?.interfaceDefinition?.resourceId) {
              Alert('Update successful!', 'Info');
            }
          },
          onError(error) {
            Alert(error.message || 'Something went wrong!', 'Severe');
          },
        })
      : saveInterfaceExecute(data, {
          onSuccess: (data) => {
            if (data.resourceId) {
              controlForm.clearErrors('interfaceId');
              Alert('Create message successful!', 'Info');
              navigate(paths.integratedInquiry.interfaceEdit.replace(':id', `${data.resourceId}`), {
                replace: true,
              });
            }
          },
          onError: (error) => {
            switch (error.errorCode) {
              case 'MSG_000':
                return controlForm.setError('interfaceId', { message: errorMessages.duplicated });
            }
          },
        });
  };

  const onSubmitRegisterForm = () => {
    registerInterfaceExecute(
      { resourceId: Number(params.id) },
      {
        onSuccess(data) {
          if (data?.interfaceDefinition?.resourceId) {
            Alert('Register successful', 'Info');
            navigate(paths.integratedInquiry.interfaceDetail.replace(':id', `${data.interfaceDefinition.resourceId}`), {
              replace: true,
            });
          }
        },
        onError(error) {
          onErrorRegister?.(error);
          Alert(error.message || 'Something went wrong!', 'Severe');
        },
      }
    );
  };

  const onSubmitDeleteForm = () => {
    deleteInterfaceExecute(
      { resourceId: Number(params.id) },
      {
        onSuccess() {
          Alert('Delete successful', 'Info');
          navigate(paths.integratedInquiry.index, {
            replace: true,
          });
        },
        onError(error) {
          Alert(error.message || 'Something went wrong!', 'Severe');
        },
      }
    );
  };

  const isHasMappingData = useMemo(() => {
    const requestMapping = controlForm.getValues('requestMapping');
    const responseMapping = controlForm.getValues('responseMapping');
    return !(requestMapping && responseMapping);
  }, [refetchMappingKey]);

  return (
    <Header>
      <PageTitle
        breadcrumbs={interfaceDetail.interfaceId ? interfaceEditBreadcrumbs : interfaceCreateBreadcrumbs}
        title={interfaceDetail.interfaceId ? '인터페이스 편집' : '인터페이스 등록'}
        isShowBackIcon={!!params.id}
      />
      <PageActionsWrapper>
        <Button
          variant="contained"
          startIcon={<CheckIcon />}
          disabled={!controlForm.formState.isValid || isHasMappingData}
          size="large"
          onClick={onSubmitRegisterForm}
        >
          등록하기
        </Button>
        <Button
          variant="contained"
          startIcon={<DeleteOutline />}
          disabled={!params.id}
          size="large"
          color="secondary"
          onClick={onSubmitDeleteForm}
        >
          삭제하기
        </Button>
        <Button
          disabled={controlForm.watch('interfaceId') === 'NOT'}
          variant="contained"
          startIcon={<SaveAsOutlined />}
          size="large"
          onClick={() => {
            onSubmitForm(controlForm.getValues());
          }}
        >
          저장하기
        </Button>
      </PageActionsWrapper>
    </Header>
  );
};

export default PageHeader;
