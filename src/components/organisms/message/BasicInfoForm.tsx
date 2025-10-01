import { useEffect, useRef, useState } from 'react';
import { Controller } from 'react-hook-form';

import { Box, Stack, Typography } from '@mui/material';

import CheckboxControlLabel from '@/components/molecules/formControls/CheckboxControlLabel';
import RadioGroupControlLabel from '@/components/molecules/formControls/RadioGroupControlLabel';
import SearchInputWithModal from '@/components/molecules/formControls/SearchInputWithModal';
import SelectControlLabel from '@/components/molecules/formControls/SelectControlLabel';
import TextFieldControlLabel from '@/components/molecules/formControls/TextFieldControlLabel';
import GridItem from '@/components/molecules/gridItem';
import { EBasicInfoType, IBasicInfo } from '@/components/organisms/message/types';
import SearchSystemCodeModal from '@/components/organisms/modals/EIMS30100M';
import { ISearchSystemCode } from '@/components/organisms/modals/EIMS30100M/types';

import { SearchOptionEnum } from '@/apis/generated/data-contracts';
import { useGetBusinessSystemCode } from '@/apis/hooks/businessSystemCode.hooks';
import { InformationIcon } from '@/assets/icons';
import { StyledTooltip } from '@/pages/common-message/styled';
import { EDefaultOption, useGetOptionsByMessageTypeCodeList } from '@/utils/hooks/useGetOptionsByCommonCode';

import { booleanStringOptions } from '@/constants/common';
import { BooleanString } from '@/constants/enum';
import { FormContainer, FormControlContainer, StyledPageContentSection } from '@/styled/components';
import { FormControlLabelWrapper } from '@/styled/form';
import { IDialogBaseRef, IOption } from '@/types/common';

const BasicInfoForm = ({ formRef, type, extendedProperties, isRegistered, defaultValue, children }: IBasicInfo) => {
  const systemCodeModalRef = useRef<IDialogBaseRef>(null);
  const [businessSystemCodeDesc, setBusinessSystemCodeDesc] =
    useState<string>('시스템 코드를 검색하면 코드가 입력됩니다.');

  const {
    watch,
    setValue,
    control,
    formState: { errors },
    clearErrors,
    getValues,
  } = formRef;
  const [systemCode, totalLength] = watch(['businessSystemCode', 'totalLength']);

  const messageTypeList = useGetOptionsByMessageTypeCodeList({
    typeDefault: EDefaultOption.MESSAGE,
    hasAllOption: true,
  });

  const { data: systemCodeData } = useGetBusinessSystemCode({
    query: { searchOption: SearchOptionEnum.CODE, keyword: systemCode },
    enabled: !!systemCode,
  });

  useEffect(() => {
    setBusinessSystemCodeDesc(systemCodeData?.fullName || '시스템 코드를 검색하면 코드가 입력됩니다.');
  }, [systemCodeData]);

  const onResetBusinessSystemCode = () => {
    setValue('businessSystemCode', defaultValue?.businessSystemCode || '');
    if (!defaultValue?.businessSystemCode) setBusinessSystemCodeDesc('시스템 코드를 검색하면 코드가 입력됩니다.');
  };

  return (
    <>
      <StyledPageContentSection>
        <Stack>
          <Typography variant="contentTitle">기본 정보</Typography>
          {children}
        </Stack>
        <FormContainer marginTop={4}>
          <FormControlContainer>
            <Controller
              name="id"
              control={control}
              render={({ field: { onChange, value } }) => (
                <TextFieldControlLabel
                  helperIcon={
                    <StyledTooltip
                      title={'메시지 입력 가이드: 서비스ID+"_"+"I","O"'}
                      placement="bottom-start"
                      followCursor
                    >
                      <Box>
                        <InformationIcon />
                      </Box>
                    </StyledTooltip>
                  }
                  label={type === EBasicInfoType.MESSAGE ? '메시지 ID' : '공통메시지 ID'}
                  value={value}
                  onChange={onChange}
                  placeholder={type === EBasicInfoType.MESSAGE ? '메시지 ID 입력' : '공통 메시지 ID 입력'}
                  required
                  errorMessage={(errors.id?.message as string) || ''}
                  autoComplete="off"
                  disabled={isRegistered}
                />
              )}
            />
          </FormControlContainer>
          <FormControlContainer>
            <Controller
              name="name"
              control={control}
              render={({ field: { onChange, value } }) => (
                <TextFieldControlLabel
                  label={type === EBasicInfoType.MESSAGE ? '메시지명' : '공통메시지명'}
                  value={value}
                  onChange={onChange}
                  placeholder="한글명 입력"
                  required
                  autoComplete="off"
                  errorMessage={(errors.name?.message as string) || ''}
                />
              )}
            />
          </FormControlContainer>
          <FormControlContainer>
            <GridItem
              label="총 길이"
              content={totalLength || '메시지 길이의 합이 표시됩니다.'}
            />
          </FormControlContainer>
          <FormControlContainer>
            <Controller
              name="inUse"
              control={control}
              render={({ field: { onChange, value } }) => (
                <RadioGroupControlLabel
                  label="사용여부"
                  options={booleanStringOptions}
                  value={value}
                  onChange={onChange}
                  required
                />
              )}
            />
          </FormControlContainer>
          <FormControlContainer>
            <Controller
              name="explanation"
              control={control}
              render={({ field: { onChange, value } }) => (
                <TextFieldControlLabel
                  label="설명"
                  value={value}
                  onChange={onChange}
                  placeholder="설명 입력"
                  errorMessage={(errors.explanation?.message as string) || ''}
                />
              )}
            />
          </FormControlContainer>
          <FormControlContainer>
            <FormControlLabelWrapper>
              <GridItem
                label={'버전정보'}
                content={getValues('versionInformation')}
              />
            </FormControlLabelWrapper>
          </FormControlContainer>
        </FormContainer>

        <FormContainer marginTop={4}>
          <FormControlContainer span={2}>
            <Controller
              name="messageType"
              control={control}
              render={({ field: { onChange, value } }) => (
                <SelectControlLabel
                  controlSx={{ flexGrow: 0, width: 'calc(50% - 200px)' }}
                  label="메시지 타입"
                  options={messageTypeList}
                  value={value || messageTypeList[0].value}
                  onChange={onChange}
                  errorMessage={(errors.messageType?.message as string) || ''}
                />
              )}
            />
          </FormControlContainer>

          {extendedProperties.map((extendedProperty, idx) => {
            return (
              <FormControlContainer
                key={extendedProperty.code}
                span={idx + 1 === extendedProperties.length && idx % 2 === 0 ? 2 : 1}
                columns={idx + 1 === extendedProperties.length && idx % 2 === 0 ? 2 : 1}
              >
                <Controller
                  name={`extended.${idx}.${extendedProperty.code}`}
                  control={control}
                  render={({ field: { onChange, value } }) => {
                    switch (extendedProperty.inputType) {
                      case 'TEXT':
                        return (
                          <TextFieldControlLabel
                            label={extendedProperty.name}
                            value={value || extendedProperty.defaultValue || ''}
                            onChange={onChange}
                            required={extendedProperty.mandatory}
                          />
                        );
                      case 'SELECT_BOX':
                        return (
                          <SelectControlLabel
                            label={extendedProperty.name || ''}
                            options={(extendedProperty.optionList || []).map((option) => {
                              return { label: option.label, value: option.value } as IOption<string>;
                            })}
                            value={value}
                            onChange={onChange}
                            required={extendedProperty.mandatory}
                            placeholder="항목을 선택해주세요"
                          />
                        );
                      // case 'SEARCH_BOX':
                      //   return (
                      //     <SearchInputWithModal
                      //       label={extendedProperty.name || ''}
                      //       value={value}
                      //       placeholder="검색"
                      //       // description={businessSystemCodeDesc}
                      //       handleSearchIconClick={() => systemCodeModalRef?.current?.show()}
                      //       // errorMessage={(errors.businessSystemCode?.message as string) || ''}
                      //     />
                      //   );

                      case 'CHECK_BOX':
                        return (
                          <CheckboxControlLabel
                            name="field4"
                            options={(extendedProperty.optionList || []).map((option) => {
                              return { label: option.label, value: option.value } as IOption<string>;
                            })}
                            values={[]}
                            label={extendedProperty.name || ''}
                            onChange={onChange}
                            required={extendedProperty.mandatory}
                          />
                        );
                      case 'COMBO_BOX':
                        return (
                          <SelectControlLabel
                            label={extendedProperty.name || ''}
                            options={(extendedProperty.optionList || []).map((option) => {
                              return { label: option.label, value: option.value } as IOption<string>;
                            })}
                            value={value}
                            onChange={onChange}
                            required={extendedProperty.mandatory}
                            placeholder="항목을 선택해주세요"
                          />
                        );
                      case 'RADIO_BUTTON':
                        return (
                          <RadioGroupControlLabel
                            options={(extendedProperty.optionList || []).map((option) => {
                              return { label: option.label, value: option.value } as IOption<string>;
                            })}
                            label={extendedProperty.name || ''}
                            value={value || BooleanString.FALSE}
                            onChange={onChange}
                          />
                        );
                      case 'READ_ONLY':
                        return (
                          <TextFieldControlLabel
                            label={extendedProperty.name}
                            value={value || extendedProperty.defaultValue || ''}
                            onChange={onChange}
                            required={extendedProperty.mandatory}
                            disabled
                          />
                        );
                      default:
                        return (
                          <GridItem
                            label={extendedProperty.name || ''}
                            content={value || extendedProperty.defaultValue}
                          />
                        );
                    }
                  }}
                />
              </FormControlContainer>
            );
          })}
        </FormContainer>

        <FormContainer marginTop={4}>
          <FormControlContainer span={2}>
            <Controller
              name="businessSystemCode"
              control={control}
              render={({ field: { value } }) => (
                <SearchInputWithModal
                  label="업무 시스템 코드"
                  value={value}
                  placeholder="시스템 코드 검색"
                  description={businessSystemCodeDesc}
                  handleSearchIconClick={() => systemCodeModalRef?.current?.show()}
                  errorMessage={(errors.businessSystemCode?.message as string) || ''}
                  resetValue={onResetBusinessSystemCode}
                  showReset={value !== defaultValue?.businessSystemCode}
                />
              )}
            />
          </FormControlContainer>

          {type === EBasicInfoType.MESSAGE && (
            <>
              <FormControlContainer>
                <Controller
                  name="useCommonMessage"
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <RadioGroupControlLabel
                      label="공통메시지 사용여부"
                      options={booleanStringOptions}
                      value={value || BooleanString.FALSE}
                      onChange={(value) => {
                        onChange(value);
                      }}
                      required
                    />
                  )}
                />
              </FormControlContainer>
              <FormControlContainer>
                <Controller
                  name="useTopMessage"
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <RadioGroupControlLabel
                      label="상위메시지 사용여부"
                      options={booleanStringOptions}
                      value={value || BooleanString.FALSE}
                      onChange={(value) => {
                        onChange(value);
                      }}
                      required
                    />
                  )}
                />
              </FormControlContainer>
            </>
          )}
        </FormContainer>
      </StyledPageContentSection>

      <SearchSystemCodeModal
        modalRef={systemCodeModalRef}
        onSubmit={(data: ISearchSystemCode) => {
          setValue('businessSystemCode', data.code, { shouldDirty: true });
          clearErrors('businessSystemCode');
          systemCodeModalRef?.current?.hide();
        }}
      />
    </>
  );
};

export default BasicInfoForm;
