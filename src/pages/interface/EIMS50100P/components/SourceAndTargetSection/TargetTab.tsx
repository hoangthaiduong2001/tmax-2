import { useEffect, useRef, useState } from 'react';
import { Controller } from 'react-hook-form';

import { Box, Tab, Tabs, Typography } from '@mui/material';

import SearchInputWithModal from '@/components/molecules/formControls/SearchInputWithModal';
import SearchSystemCodeModal from '@/components/organisms/modals/EIMS30100M';
import { ISearchSystemCode } from '@/components/organisms/modals/EIMS30100M/types';

import { PropertyTypeEnum, ResourceTypeEnum, SearchOptionEnum } from '@/apis/generated/data-contracts';
import { useGetBusinessSystemCode } from '@/apis/hooks/businessSystemCode.hooks';
import { useGetExtensionPropertyByTypeCombination } from '@/apis/hooks/extensionProperty.hooks';
import ExtendedPropertiesSection from '@/pages/interface/EIMS50100P/components/ExtendedPropertiesSection';
import ExtensionPropertyField from '@/pages/interface/EIMS50100P/components/ExtensionPropertyField';
import RequestMessageTab from '@/pages/interface/EIMS50100P/components/SourceAndTargetSection/RequestMessageTab';
import ResponseMessageTab from '@/pages/interface/EIMS50100P/components/SourceAndTargetSection/ResponseMessageTab';
import SourceAndTargetTabWrapper from '@/pages/interface/EIMS50100P/components/SourceAndTargetSection/SourceAndTargetTabWrapper';
import { StyledChip } from '@/pages/interface/EIMS50100P/styled';
import { IControl } from '@/pages/interface/EIMS50100P/type';

import { FormContainer, FormControlContainer } from '@/styled/components';
import { IDialogBaseRef } from '@/types/common';

const TargetTab = ({ controlForm, openMappingModal }: IControl) => {
  const [tab, setTab] = useState(0);
  const systemCodeModalRef = useRef<IDialogBaseRef>(null);
  const [businessSystemCodeDesc, setBusinessSystemCodeDesc] =
    useState<string>('시스템 코드를 검색하면 코드가 입력됩니다.');
  const { control, watch, setValue, getValues } = controlForm;
  const { category, processingClassification, processingMethod } = watch('basicInformation');
  const targetSystemCode = watch('targetSystem.code');

  const handleChangeTab = (_event: React.SyntheticEvent, newValue: number) => {
    setTab(newValue);
  };

  const { data: systemCodeData } = useGetBusinessSystemCode({
    query: { searchOption: SearchOptionEnum.CODE, keyword: targetSystemCode || '' },
    enabled: !!targetSystemCode,
  });

  const { data: extensionProperty, isFetching: isExtendedPropertiesFetching } =
    useGetExtensionPropertyByTypeCombination({
      query: {
        resourceType: ResourceTypeEnum.TARGET_SYSTEM,
        interfaceType: category || '',
        handlingType: processingClassification || '',
        responseType: processingMethod || '',
      },
      enabled: !!category && !!processingClassification && !!processingMethod,
    });

  const handleResetSearchInputModal = () => {
    setValue('targetSystem.code', '');
    setBusinessSystemCodeDesc('시스템 코드를 검색하면 코드가 입력됩니다.');
  };

  useEffect(() => {
    setBusinessSystemCodeDesc(systemCodeData?.fullName || '시스템 코드를 검색하면 코드가 입력됩니다.');
  }, [systemCodeData]);

  useEffect(() => {
    const currentExProps = getValues('targetSystem.properties')?.filter(
      (item) => item.type !== PropertyTypeEnum.EXTENSION_PROPERTY
    );

    setValue('targetSystem.properties', currentExProps);
    setValue('targetSystem.extendedProperties', []);
  }, [isExtendedPropertiesFetching]);

  return (
    <>
      <Typography variant="sectionTitle">타겟 기본정보</Typography>

      <FormContainer marginTop={5}>
        <FormControlContainer
          sx={{ display: 'flex', alignItems: 'center' }}
          span={2}
        >
          <Controller
            name="targetSystem.code"
            control={control}
            render={({ field: { value } }) => (
              <SearchInputWithModal
                label="업무 시스템 코드"
                value={value}
                placeholder="시스템 코드 검색"
                description={businessSystemCodeDesc}
                handleSearchIconClick={() => systemCodeModalRef?.current?.show()}
                required
                isReadonlyInputProps={false}
                resetValue={handleResetSearchInputModal}
                showReset={value === systemCodeData?.code}
              />
            )}
          />
        </FormControlContainer>

        {extensionProperty?.fields &&
          !!extensionProperty?.fields?.length &&
          extensionProperty?.fields?.map((field, idx) => {
            const isLastRow =
              extensionProperty?.fields &&
              idx === extensionProperty?.fields.length - 1 &&
              extensionProperty?.fields?.length % 2 !== 0;

            return (
              <FormControlContainer
                key={`InterfaceTargetExtensionProperty_${field.resourceId}`}
                span={isLastRow ? 2 : 1}
              >
                <Controller
                  name={`targetSystem.extendedProperties.${idx}.value`}
                  control={control}
                  render={({ field: { onChange, value } }) => {
                    setValue(`targetSystem.extendedProperties.${idx}.sequence`, field?.sequence || 0);
                    setValue(`targetSystem.extendedProperties.${idx}.key`, field?.code || '');
                    setValue(`targetSystem.extendedProperties.${idx}.label`, field?.name || '');
                    setValue(`targetSystem.extendedProperties.${idx}.type`, PropertyTypeEnum.EXTENSION_PROPERTY);

                    return (
                      <ExtensionPropertyField
                        field={field}
                        value={value}
                        onChange={onChange}
                      />
                    );
                  }}
                />
              </FormControlContainer>
            );
          })}
      </FormContainer>

      <ExtendedPropertiesSection
        controlForm={controlForm}
        fieldName="targetSystem.properties"
        hasPadding={false}
        hasBoxShadow={false}
      />

      <Box marginTop="30px">
        <Tabs
          value={tab}
          onChange={handleChangeTab}
          indicatorColor="secondary"
          TabIndicatorProps={{
            style: {
              backgroundColor: 'gray',
            },
          }}
          textColor="secondary"
        >
          <Tab
            sx={{
              flexDirection: 'row',
            }}
            label={
              <>
                요청메시지
                <StyledChip
                  label="미완료"
                  variant="filled"
                  disabled={tab !== 0}
                  isActive={tab === 0}
                />
              </>
            }
          />
          <Tab label="응답메시지" />
        </Tabs>

        <SourceAndTargetTabWrapper
          value={tab}
          index={0}
        >
          <RequestMessageTab
            controlForm={controlForm}
            systemType="target"
            openMappingModal={openMappingModal}
          />
        </SourceAndTargetTabWrapper>
        <SourceAndTargetTabWrapper
          value={tab}
          index={1}
        >
          <ResponseMessageTab
            controlForm={controlForm}
            systemType="target"
            openMappingModal={openMappingModal}
          />
        </SourceAndTargetTabWrapper>
      </Box>

      <SearchSystemCodeModal
        modalRef={systemCodeModalRef}
        onSubmit={(data: ISearchSystemCode) => {
          setValue('targetSystem.code', data.code);
          systemCodeModalRef?.current?.hide();
        }}
      />
    </>
  );
};

export default TargetTab;
