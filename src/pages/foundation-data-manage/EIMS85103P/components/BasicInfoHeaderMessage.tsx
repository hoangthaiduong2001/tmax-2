import { ReactNode, useEffect, useRef } from 'react';
import { Controller, useFormContext } from 'react-hook-form';

import { InfoOutlined } from '@mui/icons-material';
import { Box, Tooltip, Typography } from '@mui/material';

import RadioGroupControlLabel from '@/components/molecules/formControls/RadioGroupControlLabel';
import SearchInputWithModal from '@/components/molecules/formControls/SearchInputWithModal';
import SelectControlLabel from '@/components/molecules/formControls/SelectControlLabel';
import TextFieldControlLabel from '@/components/molecules/formControls/TextFieldControlLabel';
import GridItem from '@/components/molecules/gridItem';
import SearchCommonCodeProps from '@/components/organisms/modals/EIMS30123M';

import { CommonCodePropertyDto } from '@/apis/generated/data-contracts';
import { CreateCommonMessageHeaderModel } from '@/pages/foundation-data-manage/EIMS85103P/models';

import { booleanStringOptions, interfaceType, interfaceTypeOptions } from '@/constants/common';
import { dropdownSize } from '@/constants/theme';
import { FormContainer, FormControlContainer, StyledPageContentSection } from '@/styled/components';
import { StyledFormWrapper } from '@/styled/form';
import { IDialogBaseRef } from '@/types/common';

const BasicInfoCommonHeaderMessage = ({
  isValidation = true,
  children,
}: {
  isValidation?: boolean;
  children?: ReactNode;
}) => {
  const controlForm = useFormContext<CreateCommonMessageHeaderModel>();
  const {
    clearErrors,
    setValue,
    control,
    watch,
    formState: { errors },
  } = controlForm || {};

  const [basicFormInterfaceType = '', externalAgencyCode = '', externalAgencyCodeName = '', totalLength] = watch([
    'interfaceType',
    'externalAgencyCode',
    'externalAgencyCodeName',
    'totalLength',
  ]);
  const searchCommonCodeModalRef = useRef<IDialogBaseRef>(null);

  const handleSubmitSearchModal = (data: CommonCodePropertyDto) => {
    setValue('externalAgencyCode', data.code || '');
    setValue('externalAgencyCodeName', data.name);
    clearErrors('externalAgencyCode');
  };

  useEffect(() => {
    if (basicFormInterfaceType !== interfaceType.FEP) {
      setValue('externalAgencyCode', '');
      setValue('externalAgencyCodeName', '');
    }

    clearErrors('externalAgencyCode');
  }, [basicFormInterfaceType]);

  return (
    <StyledPageContentSection>
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Typography variant="contentTitle">기본 정보</Typography>

        <Tooltip
          followCursor
          disableFocusListener
          disableTouchListener
          placement="bottom-start"
          title={'입력규칙: 메시지ID입력가이드 따름'}
        >
          <InfoOutlined
            fontSize="small"
            sx={({ palette }) => ({
              marginLeft: 2,
              color: palette.neutralLight[600],
            })}
          />
        </Tooltip>

        {children}
      </Box>

      <StyledFormWrapper>
        <FormContainer>
          <FormControlContainer
            span={2}
            columns={2}
          >
            <Controller
              control={control}
              name="interfaceType"
              render={({ field: { onChange, value } }) => (
                <SelectControlLabel
                  required
                  label="유형"
                  onChange={onChange}
                  sx={{ columnSpan: 1 }}
                  options={interfaceTypeOptions}
                  errorMessage={isValidation ? errors.interfaceType?.message : ''}
                  value={value || interfaceTypeOptions[0].value}
                  selectSx={{ width: dropdownSize.medium }}
                />
              )}
            />
          </FormControlContainer>

          {basicFormInterfaceType === interfaceType.FEP && (
            <FormControlContainer span={2}>
              <SearchInputWithModal
                required
                value={externalAgencyCode}
                isNotUseReadOnlyBackground
                label="대외기관명"
                handleSearchIconClick={() => {
                  searchCommonCodeModalRef.current?.show();
                }}
                placeholder="공통코드 검색"
                description={externalAgencyCodeName || '시스템 코드를 검색하면 코드가 입력됩니다.'}
                errorMessage={isValidation ? errors.externalAgencyCode?.message : ''}
              />
            </FormControlContainer>
          )}

          <FormControlContainer>
            <Controller
              name="messageId"
              control={control}
              render={({ field: { onChange, value } }) => (
                <TextFieldControlLabel
                  required
                  value={value}
                  onChange={onChange}
                  label="공통헤더 메시지 ID"
                  placeholder="사용자 ID 입력(50자 이내)"
                  errorMessage={errors.messageId?.message || ''}
                  maxLength={50}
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
                  required
                  value={value}
                  onChange={onChange}
                  label="공통헤더 메시지명"
                  placeholder="한글명 입력"
                  errorMessage={isValidation ? errors.name?.message : ''}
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
                  required
                  value={value}
                  label="사용여부"
                  onChange={onChange}
                  options={booleanStringOptions}
                  errorMessage={isValidation ? errors.inUse?.message : ''}
                />
              )}
            />
          </FormControlContainer>

          <FormControlContainer
            span={2}
            columns={1}
          >
            <Controller
              name="comments"
              control={control}
              render={({ field: { onChange, value } }) => (
                <TextFieldControlLabel
                  label="설명"
                  value={value}
                  onChange={onChange}
                  placeholder="설명 입력"
                  errorMessage={isValidation ? errors.comments?.message : ''}
                />
              )}
            />
          </FormControlContainer>
        </FormContainer>
      </StyledFormWrapper>

      <SearchCommonCodeProps
        modalRef={searchCommonCodeModalRef}
        onSubmit={handleSubmitSearchModal}
        code="EXTERNAL_AGENCY_CODE"
      />
    </StyledPageContentSection>
  );
};

export default BasicInfoCommonHeaderMessage;
