import { SyntheticEvent, useEffect, useRef, useState } from 'react';
import { Controller, useFieldArray, useFormContext } from 'react-hook-form';

import { Box, Tab, Tabs, Typography } from '@mui/material';

import SearchInputWithModal from '@/components/molecules/formControls/SearchInputWithModal';
import SelectControlLabel from '@/components/molecules/formControls/SelectControlLabel';
import TextFieldControlLabel from '@/components/molecules/formControls/TextFieldControlLabel';
import GridItem from '@/components/molecules/gridItem';
import SearchSystemCodeModal from '@/components/organisms/modals/EIMS30100M';
import { ISearchSystemCode } from '@/components/organisms/modals/EIMS30100M/types';

import { PropertyDto, ResourceTypeEnum, SearchOptionEnum } from '@/apis/generated/data-contracts';
import { useGetBusinessSystemCode } from '@/apis/hooks/businessSystemCode.hooks';
import { useGetExtensionPropertyByTypeCombination } from '@/apis/hooks/extensionProperty.hooks';
import ChildTab from '@/pages/interface/EIMS50100P-New/components/tab/ChildTab';
import { EParentTabType } from '@/pages/interface/EIMS50100P-New/constant';
import { StyledChip } from '@/pages/interface/EIMS50100P-New/styled';
import { InterfaceModel, TSystemPath } from '@/pages/interface/EIMS50100P-New/type';

import { FormContainer, FormControlContainer } from '@/styled/components';
import { IDialogBaseRef, IOption } from '@/types/common';

const ParentTab = ({ type }: { type: EParentTabType }) => {
  const systemPath: TSystemPath = EParentTabType.RESOURCE === type ? 'sourceSystem' : 'targetSystem';

  const [activeTab, setActiveTab] = useState(0);
  const controlForm = useFormContext<InterfaceModel>();
  const systemCodeModalRef = useRef<IDialogBaseRef>(null);

  const [businessSystemCodeDesc, setBusinessSystemCodeDesc] =
    useState<string>('시스템 코드를 검색하면 코드가 입력됩니다.');

  const { control, watch, setValue } = controlForm;

  const [category = '', processingClassification = '', processingMethod = '', systemCode] = watch([
    'basicInformation.category',
    'basicInformation.processingClassification',
    'basicInformation.processingMethod',
    `${systemPath}.systemCode`,
  ]);

  const handleChangeTab = (event: SyntheticEvent, index: number) => {
    setActiveTab(index);
  };

  const { data: systemCodeData } = useGetBusinessSystemCode({
    query: { searchOption: SearchOptionEnum.CODE, keyword: systemCode || '' },
    enabled: !!systemCode,
  });

  const { data: extensionProperty } = useGetExtensionPropertyByTypeCombination({
    query: {
      resourceType: systemPath === 'sourceSystem' ? ResourceTypeEnum.SOURCE_SYSTEM : ResourceTypeEnum.TARGET_SYSTEM,
      interfaceType: category,
      handlingType: processingClassification,
      responseType: processingMethod,
    },
    enabled: !!(category && processingClassification && processingMethod),
  });

  const { fields: extensionPropertyField } = extensionProperty || {};

  const { fields, replace } = useFieldArray({
    control,
    name: `${systemPath}.propertyList`,
  });

  useEffect(() => {
    if (!fields.length) {
      const newPropertyData =
        extensionPropertyField?.map((item) => {
          const { resourceId, defaultValue = '', name = '' } = item;
          return {
            key: (resourceId || '').toString(),
            value: defaultValue,
            label: name,
          } as PropertyDto;
        }) || [];

      replace(newPropertyData);
    }
  }, [extensionPropertyField]);

  useEffect(() => {
    setBusinessSystemCodeDesc(systemCodeData?.fullName || '시스템 코드를 검색하면 코드가 입력됩니다.');
  }, [systemCodeData]);

  return (
    <Box padding={5}>
      <Typography variant="sectionTitle">
        {type === EParentTabType.RESOURCE ? '소스 기본정보' : '타겟 기본정보'}
      </Typography>

      <FormContainer
        columns={2}
        marginTop={5}
      >
        <FormControlContainer span={2}>
          <Controller
            name={`${systemPath}.systemCode`}
            control={control}
            render={({ field: { value } }) => (
              <SearchInputWithModal
                label="업무 시스템 코드"
                value={value}
                placeholder="시스템 코드 검색"
                description={businessSystemCodeDesc}
                handleSearchIconClick={() => systemCodeModalRef?.current?.show()}
                required
              />
            )}
          />
        </FormControlContainer>

        {extensionPropertyField && (
          <FormControlContainer>
            {extensionPropertyField &&
              fields?.map((field, index) => (
                <Controller
                  key={`InterfaceSourceExtensionProperty_${field.key}_${index}`}
                  name={`${systemPath}.propertyList.${index}.value`}
                  control={control}
                  render={({ field: { onChange, value } }) => {
                    const field = extensionPropertyField[index];

                    switch (extensionProperty?.fields?.[index].inputType) {
                      case 'SELECT_BOX':
                        return (
                          <SelectControlLabel
                            label={field.name || ''}
                            options={field.optionList as IOption<string>[]}
                            value={value || field.defaultValue || ''}
                            onChange={onChange}
                            required={field.mandatory}
                          />
                        );
                      case 'TEXT':
                        return (
                          <TextFieldControlLabel
                            label={field.name}
                            autoComplete="off"
                            value={value || field.defaultValue || ''}
                            onChange={onChange}
                            required={field.mandatory}
                          />
                        );
                      default:
                        return (
                          <GridItem
                            label={field?.name || ''}
                            content={value || field.defaultValue}
                          />
                        );
                    }
                  }}
                />
              ))}
          </FormControlContainer>
        )}
      </FormContainer>

      <Box marginTop="30px">
        <Tabs
          value={activeTab}
          onChange={handleChangeTab}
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
                  label="완료"
                  variant="filled"
                  disabled={activeTab !== 0}
                  isActive={activeTab === 0}
                />
              </>
            }
          />
          <Tab
            sx={{
              flexDirection: 'row',
            }}
            label={
              <>
                응답메시지
                <StyledChip
                  label="미완료"
                  variant="filled"
                  disabled={activeTab !== 1}
                  isActive={activeTab === 1}
                />
              </>
            }
          />
        </Tabs>

        {activeTab === 0 ? (
          <ChildTab
            title="요청메시지"
            subTitle={type === EParentTabType.RESOURCE ? '소스 메시지 기본정보' : '타겟 메시지 기본정보'}
            messagePath={'requestMessage'}
            systemPath={systemPath}
            key={`${systemPath}_requestMessageTab`}
          />
        ) : (
          <ChildTab
            title="응답메시지"
            subTitle={type === EParentTabType.RESOURCE ? '소스 메시지 기본정보' : '타겟 메시지 기본정보'}
            messagePath={'responseMessage'}
            systemPath={systemPath}
            key={`${systemPath}responseMessageTab`}
          />
        )}
      </Box>

      <SearchSystemCodeModal
        modalRef={systemCodeModalRef}
        onSubmit={(data: ISearchSystemCode) => {
          setValue(`${systemPath}.systemCode`, data.code);
          systemCodeModalRef?.current?.hide();
        }}
      />
    </Box>
  );
};

export default ParentTab;
