import { useEffect, useMemo, useRef, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useParams } from 'react-router-dom';

import { classValidatorResolver } from '@hookform/resolvers/class-validator';

import PageContentWrapper from '@/components/molecules/pageContentWrapper';
import { initialInterfaceValue, triggerDefaultValue } from '@/components/organisms/modals/const';
import MessageMapping from '@/components/organisms/modals/EIMS30109M';

import {
  ErrorResponseDto,
  GetInterfaceDefinitionByResourceIdDataDto,
  InterfaceDefinitionDetailStateEnum,
  MappingDto,
  SaveMappingRequestDto,
  Validate1DataDto,
} from '@/apis/generated/data-contracts';
import { useGetInterfaceByResourceId, useGetValidateInterfaceByResourceId } from '@/apis/hooks/interface.hooks';
import BasicInformationSection from '@/pages/interface/EIMS50100P/components/BasicInformationSection';
import ExtendedPropertiesSection from '@/pages/interface/EIMS50100P/components/ExtendedPropertiesSection';
import PageHeader from '@/pages/interface/EIMS50100P/components/Header';
import InterfaceId from '@/pages/interface/EIMS50100P/components/InterfaceId';
import InterfaceIDForm from '@/pages/interface/EIMS50100P/components/InterfaceIDForm';
import SourceAndTargetSection from '@/pages/interface/EIMS50100P/components/SourceAndTargetSection';
import { InterfaceModel, SystemProps, triggerModel } from '@/pages/interface/EIMS50100P/type';
import { Alert } from '@/utils/alert';
import { formatDataMessageFields, overrideDefaultValue } from '@/utils/helpers/format';

import { FormContainer, StyledPageContentSection } from '@/styled/components';
import { IDialogBaseRef } from '@/types/common';

const resolver = classValidatorResolver(InterfaceModel);
const triggerResolver = classValidatorResolver(triggerModel);

const InterfaceCreate = () => {
  const params = useParams();
  const resourceId = params.id;
  const [errorData, setErrorData] = useState<ErrorResponseDto>();

  const handleSetErrorData = (data: ErrorResponseDto) => {
    setErrorData(data);
  };

  const [systemMappingData, setSystemMappingData] = useState<{
    sourceSystem?: SystemProps;
    targetSystem?: SystemProps;
    requestMapping?: SaveMappingRequestDto;
    responseMapping?: SaveMappingRequestDto;
  }>();

  const messageMappingModalRef = useRef<IDialogBaseRef>(null);

  const { data: interfaceDetail } = useGetInterfaceByResourceId({ resourceId: Number(params.id) });
  const { data: validateData } = useGetValidateInterfaceByResourceId({
    resourceId,
    onError: (res) => {
      Alert(res.message || 'Something went wrong when validation', 'Severe');
    },
    enabled:
      !!resourceId &&
      interfaceDetail?.state !== InterfaceDefinitionDetailStateEnum.SAVED &&
      interfaceDetail?.state !== InterfaceDefinitionDetailStateEnum.DELETED,
  });

  const interfaceInfoInitValues = useMemo(() => {
    const interfaceData = overrideDefaultValue(initialInterfaceValue, {
      ...interfaceDetail,
      channelCode: interfaceDetail?.channelCode || '',
      basicInformation: {
        category: interfaceDetail?.interfaceType,
        processingClassification: interfaceDetail?.handlingType,
        processingMethod: interfaceDetail?.responseType,
      },
      ExtendedProperties: interfaceDetail?.propertyList,
    });

    interfaceData.sourceSystem.requestMessage.messageFields = formatDataMessageFields(
      interfaceData?.sourceSystem?.requestMessage?.messageFields,
      'level',
      'fieldType'
    );

    interfaceData.sourceSystem.responseMessage.messageFields = formatDataMessageFields(
      interfaceData.sourceSystem.responseMessage.messageFields,
      'level',
      'fieldType'
    );

    interfaceData.targetSystem.requestMessage.messageFields = formatDataMessageFields(
      interfaceData.targetSystem.requestMessage.messageFields,
      'level',
      'fieldType'
    );

    interfaceData.targetSystem.responseMessage.messageFields = formatDataMessageFields(
      interfaceData.targetSystem.responseMessage.messageFields,
      'level',
      'fieldType'
    );

    return interfaceData;
  }, [interfaceDetail]);

  const form = useForm({ resolver, values: interfaceInfoInitValues });
  const triggerForm = useForm({ resolver: triggerResolver, values: triggerDefaultValue });

  const openMessageMappingModal = () => {
    const [sourceSystem, targetSystem, requestMapping, responseMapping] = form.getValues([
      'sourceSystem',
      'targetSystem',
      'requestMapping',
      'responseMapping',
    ]);

    setSystemMappingData({
      sourceSystem,
      targetSystem,
      requestMapping,
      responseMapping,
    });

    messageMappingModalRef.current?.show();
  };

  useEffect(() => {
    triggerForm.reset({
      sourceSystem: {
        requestMessage: new Date().toISOString(),
        responseMessage: new Date().toISOString(),
      },
      targetSystem: {
        requestMessage: new Date().toISOString(),
        responseMessage: new Date().toISOString(),
      },
      mappingRefetchKey: new Date().toISOString(),
    });
  }, [interfaceInfoInitValues]);

  const isShowErrorData =
    (interfaceDetail?.state !== InterfaceDefinitionDetailStateEnum.SAVED &&
      interfaceDetail?.state !== InterfaceDefinitionDetailStateEnum.DELETED) ||
    !!errorData;

  return (
    <FormProvider {...triggerForm}>
      <PageHeader
        controlForm={form}
        interfaceDetail={interfaceDetail || ({} as GetInterfaceDefinitionByResourceIdDataDto)}
        params={params}
        onErrorRegister={handleSetErrorData}
      />

      <PageContentWrapper>
        <StyledPageContentSection>
          <InterfaceId
            controlForm={form}
            errorData={(errorData?.args?.[0] as Validate1DataDto) || validateData}
            isShowErrorData={isShowErrorData}
          />

          <FormContainer columns={3}>
            <InterfaceIDForm controlForm={form} />
            <BasicInformationSection controlForm={form} />
          </FormContainer>
        </StyledPageContentSection>

        <ExtendedPropertiesSection
          controlForm={form}
          fieldName="ExtendedProperties"
        />

        <SourceAndTargetSection
          controlForm={form}
          openMappingModal={openMessageMappingModal}
        />
      </PageContentWrapper>

      <MessageMapping<SystemProps>
        modalRef={messageMappingModalRef}
        sourceSystem={systemMappingData?.sourceSystem}
        targetSystem={systemMappingData?.targetSystem}
        handleConfirm={(data) => {
          form.setValue('requestMapping', data.requestMapping as SaveMappingRequestDto | undefined);
          form.setValue('responseMapping', data.responseMapping as SaveMappingRequestDto | undefined);
          triggerForm.setValue('mappingRefetchKey', new Date().toISOString());
          messageMappingModalRef.current?.hide();
        }}
        mappingData={{
          requestMapping: systemMappingData?.requestMapping as MappingDto,
          responseMapping: systemMappingData?.responseMapping as MappingDto,
        }}
        levelFieldName="level"
        mappingKey="physicalName"
      />
    </FormProvider>
  );
};

export default InterfaceCreate;
