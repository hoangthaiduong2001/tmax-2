import { useEffect, useRef, useState } from 'react';
import { Controller, useFormContext } from 'react-hook-form';

import { Button, SelectChangeEvent, Stack } from '@mui/material';
import dayjs from 'dayjs';

import CommonTextField from '@/components/atoms/input/CommonTextField';
import CheckboxControlLabel from '@/components/molecules/formControls/CheckboxControlLabel';
import RadioGroupControlLabel from '@/components/molecules/formControls/RadioGroupControlLabel';
import SearchDateRangeControl from '@/components/molecules/formControls/SearchDateRangeControlLabel';
import SearchInputWithModal from '@/components/molecules/formControls/SearchInputWithModal';
import SelectControlLabel from '@/components/molecules/formControls/SelectControlLabel';
import SearchSystemCodeModal from '@/components/organisms/modals/EIMS30100M';
import { ISearchSystemCode } from '@/components/organisms/modals/EIMS30100M/types';

import { SearchOptionEnum, UserRoleEnum } from '@/apis/generated/data-contracts';
import { useGetBusinessSystemCode } from '@/apis/hooks/businessSystemCode.hooks';
import {
  defaultQueryParam,
  defaultViewingPeriod,
  divisionTypeOptions,
  EMyJobInquiryParamsEnum,
  interfaceConditionOptions,
  interfaceFilterDefaultValues,
  interfacePeriodTypeOptions,
  messageConditionOptions,
  messageFilterDefaultValues,
  messagePeriodTypeOptions,
  stateInterfaceOptions,
  stateMessageOptions,
  systemCodeDefaultDescription,
} from '@/pages/integrated-inquiry/EIMS60100P/const';
import { SearchParamsType } from '@/pages/integrated-inquiry/EIMS60100P/types';
import { convertToFullDate } from '@/utils/helpers/date';
import { useAuth } from '@/utils/hooks/useAuth';
import { useGetOptionsByCommonCode, useGetOptionsByMessageTypeCodeList } from '@/utils/hooks/useGetOptionsByCommonCode';

import { booleanStringOptions } from '@/constants/common';
import { SortDirectionTypes } from '@/constants/table';
import { dropdownSize } from '@/constants/theme';
import { FilterFormActions, FormContainer, FormControlContainer, StyledPageContentSection } from '@/styled/components';
import { DateRangeType, ECommonCodeByCode, IDialogBaseRef, IOption } from '@/types/common';

const SearchForm = ({
  onChangeForm,
  dateRange,
}: {
  onChangeForm: (values: SearchParamsType) => void;
  dateRange: {
    from: string;
    to: string;
    periodType: string;
  };
}) => {
  const controlForm = useFormContext<SearchParamsType>();

  const {
    control,
    handleSubmit,
    reset,
    watch,
    setValue,
    getValues,
    formState: { errors },
  } = controlForm;

  const searchModalRef = useRef<IDialogBaseRef>(null);
  const { user } = useAuth();
  const [viewingPeriod, setViewingPeriod] = useState(defaultViewingPeriod);
  const [isRefetch, setIsRefetch] = useState<boolean>();
  const [businessSystemCodeDesc, setBusinessSystemCodeDesc] = useState<string>(systemCodeDefaultDescription);

  const [targetSystemCodeDesc, setTargetSystemCodeDesc] = useState<string>(systemCodeDefaultDescription);
  const [isOpenSourceSystemCode, setIsOpenSourceSystemCode] = useState<boolean>(false);

  const [watchType, businessSystemCode, targetSystemCode] = watch(['type', 'sscl', 'tscl']);

  const isMessageDivision = watchType === 'message';

  const isNormalUser = user?.role === UserRoleEnum.ROLE_NORMAL;

  const messageDefaultValues = isNormalUser
    ? {
        ...messageFilterDefaultValues,
        cond: messageConditionOptions[0].value,
      }
    : messageFilterDefaultValues;

  const interfaceDefaultValues = isNormalUser
    ? {
        ...interfaceFilterDefaultValues,
        cond: interfaceConditionOptions[0].value,
      }
    : interfaceFilterDefaultValues;

  const removeCreatorOptions = (options: IOption<string>[]) => options.filter((option) => option.value !== 'creator');

  const getMessageConditionOptions = () =>
    isNormalUser ? removeCreatorOptions(messageConditionOptions) : messageConditionOptions;

  const getInterfaceConditionOptions = () =>
    isNormalUser ? removeCreatorOptions(interfaceConditionOptions) : interfaceConditionOptions;

  const useCommonCodeOptions = (code: ECommonCodeByCode) => {
    return useGetOptionsByCommonCode({ code, hasAllOption: true, upperCaseLabel: true });
  };

  const useGetMessageTypeCodeList = () => {
    return useGetOptionsByMessageTypeCodeList({ hasAllOption: true });
  };

  const { data: businessSystemCodeData } = useGetBusinessSystemCode({
    query: { searchOption: SearchOptionEnum.CODE, keyword: businessSystemCode },
    enabled: !!businessSystemCode,
  });

  const { data: targetSystemCodeData } = useGetBusinessSystemCode({
    query: { searchOption: SearchOptionEnum.CODE, keyword: targetSystemCode },
    enabled: !!targetSystemCode,
  });

  const interfaceTypeOptions = useCommonCodeOptions(ECommonCodeByCode.INTERFACE_TYPE);
  const messageTypeOptions = useGetMessageTypeCodeList();
  const handlingTypeOptions = useCommonCodeOptions(ECommonCodeByCode.INTERFACE_HANDLING_TYPE);
  const responseTypeOptions = useCommonCodeOptions(ECommonCodeByCode.INTERFACE_RESPONSE_TYPE);

  const onChangeViewingPeriod = (e: SelectChangeEvent) => {
    const filterFormatted = { ...viewingPeriod, periodType: e.target.value };

    setViewingPeriod(filterFormatted);
  };

  const onDateRangeChange = (dateRange: DateRangeType) => {
    const { startDate, endDate } = dateRange;

    setValue(EMyJobInquiryParamsEnum.fromDate, convertToFullDate(startDate));
    setValue(EMyJobInquiryParamsEnum.toDate, convertToFullDate(endDate));

    setViewingPeriod((pre) => {
      return {
        ...pre,
        from: convertToFullDate(startDate),
        to: convertToFullDate(endDate),
      };
    });
  };

  const onSubmitForm = (formData: SearchParamsType) => {
    const { from, to, periodType } = viewingPeriod;

    onChangeForm({ ...formData, from, to, periodType });
  };

  const handleReset = () => {
    reset(isMessageDivision ? messageDefaultValues : interfaceDefaultValues);

    setViewingPeriod(defaultViewingPeriod);
  };

  const onResetBusinessSystemCode = () => {
    setValue(EMyJobInquiryParamsEnum.sourceSystemCodeList, '');
    if (!defaultQueryParam?.[EMyJobInquiryParamsEnum.sourceSystemCodeList])
      setBusinessSystemCodeDesc(systemCodeDefaultDescription);
  };

  const onResetTargetSystemCode = () => {
    setValue(EMyJobInquiryParamsEnum.targetSystemCodeList, '');
    if (!defaultQueryParam?.[EMyJobInquiryParamsEnum.targetSystemCodeList])
      setTargetSystemCodeDesc(systemCodeDefaultDescription);
  };

  const onResetForm = () => {
    handleReset();
    onResetBusinessSystemCode();
    onResetTargetSystemCode();
    onChangeForm({
      type: isMessageDivision ? divisionTypeOptions[1].value : divisionTypeOptions[0].value,
      [EMyJobInquiryParamsEnum.condition]: '',
      [EMyJobInquiryParamsEnum.conditionValue]: '',
      [EMyJobInquiryParamsEnum.category]: '',
      [EMyJobInquiryParamsEnum.messageType]: [],
      [EMyJobInquiryParamsEnum.sourceSystemCodeList]: '',
      [EMyJobInquiryParamsEnum.targetSystemCodeList]: '',
      [EMyJobInquiryParamsEnum.handlingType]: '',
      [EMyJobInquiryParamsEnum.responseType]: '',
      [EMyJobInquiryParamsEnum.states]: isMessageDivision
        ? messageFilterDefaultValues.states
        : interfaceFilterDefaultValues.states,
      [EMyJobInquiryParamsEnum.fromDate]: defaultViewingPeriod.from,
      [EMyJobInquiryParamsEnum.toDate]: defaultViewingPeriod.to,
      [EMyJobInquiryParamsEnum.inUse]: 'true',
      [EMyJobInquiryParamsEnum.periodType]: defaultViewingPeriod.periodType,
    });
  };

  useEffect(() => {
    setViewingPeriod((prevFilter) => ({
      ...prevFilter,
      periodType: dateRange.periodType,
      from: convertToFullDate(dateRange.from || dayjs().subtract(1, 'month')),
      to: convertToFullDate(dateRange.to || dayjs()),
    }));
  }, [dateRange]);

  useEffect(() => {
    if (isRefetch !== undefined) {
      onChangeForm(getValues());
    }
  }, [isRefetch]);

  useEffect(() => {
    setBusinessSystemCodeDesc(businessSystemCodeData?.fullName || systemCodeDefaultDescription);
  }, [businessSystemCodeData]);

  useEffect(() => {
    setTargetSystemCodeDesc(targetSystemCodeData?.fullName || systemCodeDefaultDescription);
  }, [targetSystemCodeData]);

  return (
    <StyledPageContentSection marginTop>
      <FormContainer columns={2}>
        <FormControlContainer span={2}>
          <Controller
            name="type"
            control={control}
            render={({ field: { onChange, value } }) => (
              <RadioGroupControlLabel
                label="구분"
                options={[
                  divisionTypeOptions[0],
                  { ...divisionTypeOptions[1], disabled: user?.role === UserRoleEnum.ROLE_APPROVAL_MANAGER },
                ]}
                value={value}
                errorMessage={(errors.type?.message as string) || ''}
                onChange={(e) => {
                  reset({
                    ...(isMessageDivision ? interfaceDefaultValues : messageDefaultValues),
                    type: e,
                    from: defaultViewingPeriod.from,
                    to: defaultViewingPeriod.to,
                    sortKey: 'creationDate',
                    sortType: SortDirectionTypes.DESC,
                    periodType: defaultViewingPeriod.periodType,
                  });
                  setBusinessSystemCodeDesc(systemCodeDefaultDescription);
                  setTargetSystemCodeDesc(systemCodeDefaultDescription);
                  onChange(e);
                  setIsRefetch((prev) => !prev);
                }}
              />
            )}
          />
        </FormControlContainer>

        <FormControlContainer span={isMessageDivision ? 2 : 1}>
          <Stack
            alignItems="center"
            columnGap={2}
          >
            <Controller
              name="cond"
              control={control}
              render={({ field: { onChange, value } }) => (
                <SelectControlLabel
                  label="조회조건"
                  options={isMessageDivision ? getMessageConditionOptions() : getInterfaceConditionOptions()}
                  value={value}
                  isUseLabelWithDefault={false}
                  onChange={onChange}
                  selectSx={{ width: isMessageDivision ? dropdownSize.medium : dropdownSize.small }}
                  controlSx={{ paddingRight: 0 }}
                  errorMessage={(errors.cond?.message as string) || ''}
                />
              )}
            />
            <Controller
              name="condVal"
              control={control}
              render={({ field: { onChange, value } }) => (
                <CommonTextField
                  value={value}
                  onChange={onChange}
                  margin="0px"
                  padding="0 8px 0 0"
                  placeholder="PlaceHolder"
                  errorMessage={(errors.condVal?.message as string) || ''}
                  maxLength={50}
                />
              )}
            />
          </Stack>
        </FormControlContainer>

        {!isMessageDivision && (
          <FormControlContainer>
            <Controller
              name="cat"
              control={control}
              render={({ field: { onChange, value } }) => (
                <SelectControlLabel
                  label="유형"
                  options={interfaceTypeOptions}
                  value={value || interfaceTypeOptions[0].value}
                  onChange={onChange}
                  errorMessage={(errors.cat?.message as string) || ''}
                />
              )}
            />
          </FormControlContainer>
        )}

        {isMessageDivision && (
          <FormControlContainer span={2}>
            <Controller
              name="msgType"
              control={control}
              render={({ field: { onChange, value } }) => (
                <CheckboxControlLabel
                  name="msgType"
                  label="메시지타입"
                  options={messageTypeOptions}
                  onChange={onChange}
                  values={value}
                  errorMessage={(errors.msgType?.message as string) || ''}
                />
              )}
            />
          </FormControlContainer>
        )}

        <FormControlContainer span={isMessageDivision ? 2 : 1}>
          <Controller
            name="sscl"
            control={control}
            render={({ field: { value } }) => (
              <SearchInputWithModal
                label={isMessageDivision ? '업무시스템코드' : '소스시스템코드'}
                value={value}
                placeholder="시스템 코드 검색"
                description={businessSystemCodeDesc}
                handleSearchIconClick={() => {
                  searchModalRef?.current?.show();
                  setIsOpenSourceSystemCode(true);
                }}
                errorMessage={(errors.sscl?.message as string) || ''}
                resetValue={onResetBusinessSystemCode}
                showReset={value !== defaultQueryParam?.[EMyJobInquiryParamsEnum.sourceSystemCodeList]}
              />
            )}
          />
        </FormControlContainer>

        {!isMessageDivision && (
          <>
            <FormControlContainer>
              <Controller
                name="tscl"
                control={control}
                render={({ field: { value } }) => (
                  <SearchInputWithModal
                    label="타겟시스템코드"
                    value={value}
                    placeholder="업무 시스템 코드 검색"
                    description={targetSystemCodeDesc}
                    handleSearchIconClick={() => {
                      searchModalRef?.current?.show();
                      setIsOpenSourceSystemCode(false);
                    }}
                    errorMessage={(errors.tscl?.message as string) || ''}
                    resetValue={onResetTargetSystemCode}
                    showReset={value !== defaultQueryParam?.[EMyJobInquiryParamsEnum.targetSystemCodeList]}
                  />
                )}
              />
            </FormControlContainer>

            <FormControlContainer>
              <Controller
                name="hdlType"
                control={control}
                render={({ field: { onChange, value } }) => (
                  <SelectControlLabel
                    label="처리구분"
                    options={handlingTypeOptions}
                    value={value || handlingTypeOptions[0].value}
                    onChange={onChange}
                    errorMessage={(errors.hdlType?.message as string) || ''}
                  />
                )}
              />
            </FormControlContainer>

            <FormControlContainer>
              <Controller
                name="resType"
                control={control}
                render={({ field: { onChange, value } }) => (
                  <SelectControlLabel
                    label="처리방식"
                    options={responseTypeOptions}
                    value={value || responseTypeOptions[0].value}
                    onChange={onChange}
                    errorMessage={(errors.resType?.message as string) || ''}
                  />
                )}
              />
            </FormControlContainer>
          </>
        )}
        <>
          <FormControlContainer span={isMessageDivision ? 1 : 2}>
            <Controller
              name="states"
              control={control}
              render={({ field: { onChange, value } }) => (
                <CheckboxControlLabel
                  name="states"
                  label="진행상태"
                  options={isMessageDivision ? stateMessageOptions : stateInterfaceOptions}
                  onChange={onChange}
                  values={value}
                  errorMessage={(errors.states?.message as string) || ''}
                />
              )}
            />
          </FormControlContainer>

          {isMessageDivision && (
            <FormControlContainer span={1}>
              <Controller
                name="inUse"
                control={control}
                render={({ field: { onChange, value } }) => (
                  <RadioGroupControlLabel
                    label="사용여부"
                    options={booleanStringOptions}
                    value={value}
                    onChange={onChange}
                    errorMessage={(errors.inUse?.message as string) || ''}
                  />
                )}
              />
            </FormControlContainer>
          )}
        </>
        <FormControlContainer span={2}>
          <SearchDateRangeControl
            label="조회기간"
            onChange={onDateRangeChange}
            selectValue={viewingPeriod.periodType}
            options={isMessageDivision ? messagePeriodTypeOptions : interfacePeriodTypeOptions}
            onSelectChange={onChangeViewingPeriod}
            value={{ startDate: viewingPeriod.from, endDate: viewingPeriod.to }}
          />
        </FormControlContainer>
      </FormContainer>

      <FilterFormActions>
        <Button
          variant="text"
          color="secondary"
          onClick={onResetForm}
        >
          초기화
        </Button>
        <Button
          variant="contained"
          size="medium"
          className="pageSearchButton"
          onClick={handleSubmit(onSubmitForm)}
        >
          검색
        </Button>
      </FilterFormActions>

      <SearchSystemCodeModal
        modalRef={searchModalRef}
        onSubmit={(data: ISearchSystemCode) => {
          if (isOpenSourceSystemCode) {
            setValue(EMyJobInquiryParamsEnum.sourceSystemCodeList, data.code, { shouldValidate: true });
          } else {
            setValue(EMyJobInquiryParamsEnum.targetSystemCodeList, data.code, { shouldValidate: true });
          }

          searchModalRef.current?.hide();
        }}
      />
    </StyledPageContentSection>
  );
};

export default SearchForm;
