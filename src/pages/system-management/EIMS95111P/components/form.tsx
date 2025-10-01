import { useEffect, useRef, useState } from 'react';
import { Controller } from 'react-hook-form';

import ClearIcon from '@mui/icons-material/Clear';
import { Box, Button, Stack, TextField, Typography } from '@mui/material';

import { StyledChip } from '@/components/atoms/chips';
import RadioGroupControlLabel from '@/components/molecules/formControls/RadioGroupControlLabel';
import SearchInputWithModal from '@/components/molecules/formControls/SearchInputWithModal';
import SelectControlLabel from '@/components/molecules/formControls/SelectControlLabel';
import GridItem from '@/components/molecules/gridItem';
import ConfirmModal from '@/components/organisms/modals/ConfirmModal';
import SearchSystemCodeModal from '@/components/organisms/modals/EIMS30100M';
import SearchCommonCodeProps from '@/components/organisms/modals/EIMS30123M';

import { CommonCodePropertyDto, DeploySystemTypeEnum } from '@/apis/generated/data-contracts';
import { booleanStringOptionsSelectType, FormDeployServerProps } from '@/pages/system-management/EIMS95111P/const';
import { isValidUrl } from '@/pages/system-management/EIMS95111P/utils';
import { Alert } from '@/utils/alert';
import { useGetOptionsByCommonCode } from '@/utils/hooks/useGetOptionsByCommonCode';

import { booleanStringOptions } from '@/constants/common';
import {
  FormContainer,
  FormControlContainer,
  PageContainer,
  PageContentWrapper,
  StyledPageContentSection,
} from '@/styled/components';
import { ControlWrapper, FormSection } from '@/styled/form';
import { ECommonCodeByCode, IDialogBaseRef } from '@/types/common';

const FormDeployServer = ({ formControl }: FormDeployServerProps) => {
  const businessSystemCodeModalRef = useRef<IDialogBaseRef>(null);
  const urlModalRef = useRef<IDialogBaseRef>(null);
  const commonCodeModalRef = useRef<IDialogBaseRef>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isEnabledAddUrlBtn, setIsEnabledAddUrlBtn] = useState<boolean>(false);
  const {
    control,
    getValues,
    setValue,
    watch,
    formState: { errors },
  } = formControl;

  const [type, businessSystemCodes, urls, inputBusinessSystem, deployServerCode, inputDeployServerCode] = watch([
    'type',
    'businessSystemCodes',
    'urls',
    'inputBusinessSystem',
    'deployServerCode',
    'inputDeployServerCode',
  ]);

  const getIdLinkedServer = useGetOptionsByCommonCode({
    code: ECommonCodeByCode.INTERFACE_TYPE,
    useDefaultError: true,
    labelName: 'name',
    valueName: 'code',
  });

  const handleAddUrl = () => {
    urlModalRef.current?.show(() => {
      if (inputRef.current) {
        const input = inputRef?.current?.value ?? '';
        if (isValidUrl(input)) {
          setValue('urls', [...(urls || []), input], { shouldDirty: true });
          setIsEnabledAddUrlBtn(false);
          inputRef.current.value = '';
        } else {
          Alert('입력한 URL은 유효해야 합니다.', 'Warning');
        }
      }
    });
  };

  const handleDeleteUrl = (index: number) => {
    urls?.splice(index, 1);
    setValue('urls', urls, { shouldDirty: true });
  };

  const handleDeleteBusinessSystemCodeResourceId = (index: number) => {
    inputBusinessSystem?.splice(index, 1);
    businessSystemCodes?.splice(index, 1);
    setValue('inputBusinessSystem', inputBusinessSystem);
    setValue('businessSystemCodes', businessSystemCodes);
  };

  useEffect(() => {
    if (type === DeploySystemTypeEnum.LINK_SYSTEM) {
      setValue('inputBusinessSystem', []);
      setValue('businessSystemCodes', []);
    }
  }, [type]);

  return (
    <PageContainer>
      <PageContentWrapper>
        <StyledPageContentSection>
          <Typography variant="contentTitle">배포 서버 선택</Typography>
          <FormContainer
            columns={2}
            marginTop={5}
          >
            <FormControlContainer>
              <Controller
                name="deployServerCode"
                control={control}
                render={({ field: { value } }) => (
                  <SearchInputWithModal
                    label="배포서버"
                    value={value}
                    placeholder="코드 검색"
                    required
                    description={deployServerCode ? inputDeployServerCode : '코드명이 입력됩니다.'}
                    handleSearchIconClick={() => commonCodeModalRef?.current?.show()}
                    errorMessage={(errors.deployServerCode?.message as string) || ''}
                  />
                )}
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
                    value={value?.toString() || ''}
                    onChange={onChange}
                    required
                    errorMessage={(errors.inUse?.message as string) || ''}
                  />
                )}
              />
            </FormControlContainer>
          </FormContainer>
        </StyledPageContentSection>
        <FormSection>
          <Typography variant="contentTitle">유형 선택</Typography>
          <FormContainer
            columns={1}
            marginTop={5}
          >
            <FormControlContainer>
              <Controller
                name="type"
                control={control}
                render={({ field: { onChange, value } }) => (
                  <RadioGroupControlLabel<string>
                    label="유형선택"
                    options={booleanStringOptionsSelectType}
                    value={value || ''}
                    onChange={onChange}
                    required
                    errorMessage={(errors.type?.message as string) || ''}
                  />
                )}
              />
            </FormControlContainer>
            <FormControlContainer columns={2}>
              <Controller
                name="linkSystemCode"
                control={control}
                render={({ field: { onChange, value } }) => (
                  <SelectControlLabel
                    label="연계서버"
                    options={getIdLinkedServer || []}
                    value={value?.toString() || ''}
                    onChange={onChange}
                    disabled={type !== DeploySystemTypeEnum.LINK_SYSTEM}
                    errorMessage={(errors.linkSystemCode?.message as string) || ''}
                  />
                )}
              />
            </FormControlContainer>
            <FormControlContainer columns={2}>
              <Controller
                name="inputBusinessSystem"
                control={control}
                render={({ field: { value } }) => (
                  <SearchInputWithModal
                    label="업무 시스템 등록"
                    value={type === DeploySystemTypeEnum.LINK_SYSTEM ? '' : value?.[value.length - 1]}
                    placeholder="시스템코드 검색"
                    fullWidth
                    sx={{ flex: 1 }}
                    isReadonlyInputProps={type === DeploySystemTypeEnum.LINK_SYSTEM.toString()}
                    handleSearchIconClick={() => businessSystemCodeModalRef?.current?.show()}
                    disable={type !== DeploySystemTypeEnum.BUSINESS_SYSTEM}
                    errorMessage={(errors.inputBusinessSystem?.message as string) || ''}
                  >
                    <Typography>
                      등록된 시스템 코드:
                      {type !== DeploySystemTypeEnum.LINK_SYSTEM &&
                        value?.map((item, index) => (
                          <StyledChip
                            sx={{ marginLeft: 3 }}
                            key={index}
                            label={item}
                            variant="outlined"
                            color="primary"
                            clickable
                            disabled={type !== DeploySystemTypeEnum.BUSINESS_SYSTEM}
                            onDelete={() => handleDeleteBusinessSystemCodeResourceId(index)}
                            deleteIcon={<ClearIcon />}
                          />
                        ))}
                    </Typography>
                  </SearchInputWithModal>
                )}
              />
            </FormControlContainer>
          </FormContainer>
        </FormSection>
        <FormSection>
          <Typography variant="contentTitle">배포 URL</Typography>
          <FormContainer
            columns={1}
            marginTop={5}
          >
            <FormControlContainer columns={2}>
              <Controller
                name="urls"
                control={control}
                render={({ field: { value } }) => (
                  <GridItem
                    label="URL"
                    required
                    content={
                      <Stack
                        width="100%"
                        direction="column"
                      >
                        <Stack>
                          <ControlWrapper
                            sx={{
                              gap: 2,
                            }}
                          >
                            <TextField
                              size="small"
                              sx={{ width: '100%' }}
                              variant="outlined"
                              inputRef={inputRef}
                              placeholder="배포 URL(100자 이내)"
                              inputProps={{ maxLength: 100 }}
                              onChange={() => {
                                setIsEnabledAddUrlBtn(!!inputRef.current?.value.length);
                              }}
                            />
                          </ControlWrapper>
                          <Button
                            disabled={!isEnabledAddUrlBtn}
                            sx={{ height: '28px', marginTop: '5px' }}
                            onClick={handleAddUrl}
                          >
                            추가
                          </Button>
                        </Stack>
                        <Stack
                          padding={2}
                          paddingX={4}
                          gap={2}
                          flexWrap="wrap"
                          alignItems="center"
                        >
                          등록된 배포경로:
                          {value?.map((item, index) => (
                            <StyledChip
                              key={index}
                              label={item}
                              variant="outlined"
                              color="primary"
                              clickable
                              onDelete={() => handleDeleteUrl(index)}
                              deleteIcon={<ClearIcon />}
                            />
                          ))}
                        </Stack>
                        {errors.urls && value?.length === 0 && (
                          <Typography
                            color="error"
                            paddingX={4}
                          >
                            {errors.urls.message}
                          </Typography>
                        )}
                      </Stack>
                    }
                  />
                )}
              />
            </FormControlContainer>
          </FormContainer>
        </FormSection>
        <Box />
        <SearchSystemCodeModal
          modalRef={businessSystemCodeModalRef}
          onSubmit={(data) => {
            const inputValue = getValues('inputBusinessSystem') || [];
            const currentValues = getValues('businessSystemCodes') || [];
            setValue('inputBusinessSystem', [...inputValue, data.name || ''], { shouldDirty: true });
            setValue('businessSystemCodes', [...currentValues, data.code], {
              shouldDirty: true,
            });
            businessSystemCodeModalRef.current?.hide();
          }}
        />
        <SearchCommonCodeProps
          modalRef={commonCodeModalRef}
          onSubmit={(data: CommonCodePropertyDto) => {
            setValue('deployServerCode', String(data?.code || ''), { shouldDirty: true, shouldValidate: true });
            setValue('inputDeployServerCode', data.name, { shouldDirty: true });
          }}
          code="DEPLOY_SERVER"
        />
        <ConfirmModal
          size="xs"
          ref={urlModalRef}
          title="Confirm "
        >
          입력한 URL을 추가하시겠습니까?
        </ConfirmModal>
      </PageContentWrapper>
    </PageContainer>
  );
};
export default FormDeployServer;
