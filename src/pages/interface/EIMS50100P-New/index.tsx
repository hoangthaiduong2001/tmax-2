import { FormProvider, useForm } from 'react-hook-form';

import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import { SaveAsOutlined } from '@mui/icons-material';
import { Button } from '@mui/material';

import PageContentWrapper from '@/components/molecules/pageContentWrapper';
import PageTitle from '@/components/molecules/pageTitle';
import Header from '@/components/organisms/header';

import { AnalyzingImpactIcon, ApprovalDelegationIcon, CheckIcon } from '@/assets/icons';
import ExtendedPropertiesSection from '@/pages/interface/EIMS50100P-New/components/ExtendedPropertiesSection';
import InterfaceInformationSection from '@/pages/interface/EIMS50100P-New/components/InterfaceInformationSection';
import SourceTargetSystemSection from '@/pages/interface/EIMS50100P-New/components/SourceTargetSystemSection';
import { initialInterfaceValue } from '@/pages/interface/EIMS50100P-New/constant';
import { InterfaceModel } from '@/pages/interface/EIMS50100P-New/type';
import { interfaceCreateBreadcrumbs } from '@/pages/interface/EIMS50100P/constant';

import { PageActionsWrapper } from '@/styled/components';

const resolver = classValidatorResolver(InterfaceModel);

const InterfaceCreate = () => {
  const form = useForm<InterfaceModel>({ resolver, values: initialInterfaceValue });

  const {
    getValues,
    trigger,
    formState: { errors },
  } = form;

  return (
    <>
      <FormProvider {...form}>
        <Header>
          <PageTitle
            breadcrumbs={interfaceCreateBreadcrumbs}
            title="인터페이스 등록"
          />
          <PageActionsWrapper>
            <Button
              variant="contained"
              startIcon={<ApprovalDelegationIcon />}
              disabled
              size="large"
              color="secondary"
            >
              등록하기
            </Button>

            <Button
              variant="contained"
              startIcon={<AnalyzingImpactIcon />}
              size="large"
              disabled
              color="secondary"
            >
              영향도 분석하기
            </Button>
            <Button
              variant="contained"
              startIcon={<CheckIcon />}
              disabled
              size="large"
              color="secondary"
            >
              삭제하기
            </Button>

            <Button
              variant="contained"
              startIcon={<SaveAsOutlined />}
              size="large"
              onClick={() => {
                // trigger();
                // const {
                //   basicInformation,
                //   extendsBasicInformation,
                //   sourceSystem,
                //   targetSystem,
                //   requestMapping,
                //   responseMapping,
                //   extendedPropertiesTable,
                //   CommonHeaderMessage,
                //   HeaderHeaderMessage,
                // } = getValues();
              }}
            >
              저장하기
            </Button>
          </PageActionsWrapper>
        </Header>

        <PageContentWrapper>
          <InterfaceInformationSection />

          <ExtendedPropertiesSection />

          <SourceTargetSystemSection />
        </PageContentWrapper>
      </FormProvider>
    </>
  );
};

export default InterfaceCreate;
