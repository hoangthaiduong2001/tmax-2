import { RefObject, useEffect, useRef, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';

import { Box, Button, Grid, Stack } from '@mui/material';

import { AutoCompleteOptionType } from '@/components/atoms/autoComplete/types';
import SearchDateRangeControl from '@/components/molecules/formControls/SearchDateRangeControlLabel';
import SearchInputAutocomplete from '@/components/molecules/formControls/SearchInputAutocomplete';
import SearchInputWithModal from '@/components/molecules/formControls/SearchInputWithModal';
import SelectControlLabel from '@/components/molecules/formControls/SelectControlLabel';
import SearchSystemCodeModal from '@/components/organisms/modals/EIMS30100M';
import { ISearchSystemCode } from '@/components/organisms/modals/EIMS30100M/types';
import { commonMessageFilterDefaultValues } from '@/components/organisms/modals/EIMS30103M/const';
import { MessageType, modalTitleBaseMessageTypes } from '@/components/organisms/modals/EIMS30105M/types';
import FormModal from '@/components/organisms/modals/FormModal';
import TableDetailModal from '@/components/organisms/modals/shareComponents/TableDetailModal';
import TableListModal from '@/components/organisms/modals/shareComponents/TableListModal';
import { TableViewActions } from '@/components/organisms/table/tableMapping/state/action';
import useTableView from '@/components/organisms/table/tableView/hooks/useTable';

import {
  MessageDetailDto,
  MessageInfoDto,
  SearchOptionEnum,
  StatesEnum,
  TypeEnum,
} from '@/apis/generated/data-contracts';
import { useGetBusinessSystemCode } from '@/apis/hooks/businessSystemCode.hooks';
import { useGetMessageByResourceId, useGetMessageList } from '@/apis/hooks/message.hooks';
import { useGetAllUser } from '@/apis/hooks/user.hooks';
import { Alert } from '@/utils/alert';
import { convertToDateTimeRequest, convertToFullDate, convertToFullDateTime } from '@/utils/helpers/date';
import { useGetOptionsByCommonCode } from '@/utils/hooks/useGetOptionsByCommonCode';

import { nameIdUserSearchOptions } from '@/constants/common';
import { maxModalBodyHeight } from '@/constants/maxModalBodyHeight';
import { SortDirectionTypes } from '@/constants/table';
import { componentSize } from '@/constants/theme';
import { FormContainer, FormControlContainer } from '@/styled/components';
import { DateRangeType, ECommonCodeByCode, IDialogBaseRef, IOption, TMessageInquiry } from '@/types/common';

const MessageInquiryModal = ({
  modalRef,
  handleSubmit,
  businessSystemCode,
  format,
  type,
  handleClose,
}: {
  modalRef: RefObject<IDialogBaseRef>;
  handleSubmit: (messageDetail: MessageDetailDto | undefined) => void;
  businessSystemCode?: string;
  format?: string;
  type?: MessageType;
  handleClose?: () => void;
}) => {
  const [open, setOpen] = useState(false);
  const [selectedRowData, setSelectedRowData] = useState<MessageInfoDto>();
  const [dataSearch, setDataSearch] = useState<TMessageInquiry>();
  const [resetDataSearch, setResetDataSearch] = useState<boolean>();
  const [filter, setFilter] = useState<TMessageInquiry>(commonMessageFilterDefaultValues);
  const [businessSystemCodeDesc, setBusinessSystemCodeDesc] =
    useState<string>('시스템 코드를 검색하면 코드가 입력됩니다.');

  const handleModalVisible = (isOpen: boolean) => setOpen(isOpen);
  const systemCodeModalRef = useRef<IDialogBaseRef>(null);

  const handleCloseMessageInquiryModal = () => {
    handleClose?.();
    handleClearSelect();
    handleResetForm();
    modalRef?.current?.hide();
  };

  const handleClearSelect = () => {
    setSelectedRowData(undefined);
    TableViewActions.changeSelectedRows(tableViewDispatchList)([]);
  };

  const { setValue, control, clearErrors, watch } = useForm<TMessageInquiry>();

  const tableFormData = useTableView<MessageInfoDto>({
    sortDefault: {
      field: 'resourceId',
      direction: SortDirectionTypes.DESC,
    },
    filterDefault: {},
  });

  const { queryParams, dispatch: tableViewDispatchList } = tableFormData;
  const systemCode = watch('businessSystemCode');

  const { data, refetch, isLoading } = useGetMessageList({
    queryParams: {
      ...queryParams,
      pageSize: queryParams.pageSize,
      pageNumber: queryParams.pageNumber,
      businessSystemCode: dataSearch?.businessSystemCode || systemCode,
      formats:
        dataSearch?.format !== 'NOT' && dataSearch?.format !== 'all' ? [dataSearch?.format] || [format] : undefined,
      all: dataSearch?.all || undefined,
      messageId: dataSearch?.commonMessageID || undefined,
      type: TypeEnum.BODY,
      name: dataSearch?.commonMessageName || undefined,
      creator: dataSearch?.user || undefined,
      states: [StatesEnum.REGISTERED],
      from: convertToDateTimeRequest(filter?.fromDate || '', true),
      to: convertToDateTimeRequest(filter?.toDate || '', false),
    },
    onError: (res) => {
      Alert(res.message || 'Something went wrong', 'Severe');
    },

    enabled: open && !!dataSearch,
  });

  const convertDataTableList = data?.content?.map((item) => ({
    ...item,
    creationDate: convertToFullDateTime(item?.creationDate as string | number | Date),
  }));

  const { data: systemCodeData } = useGetBusinessSystemCode({
    query: { searchOption: SearchOptionEnum.CODE, keyword: systemCode || businessSystemCode || '' },
    enabled: !!systemCode,
    onSuccess(res) {
      if (res) {
        setBusinessSystemCodeDesc(res.fullName || '시스템 코드를 검색하면 코드가 입력됩니다.');
      }
    },
  });

  const systemTypeOptions = useGetOptionsByCommonCode({
    code: ECommonCodeByCode.MESSAGE_TYPE,
    hasAllOption: true,
    labelName: 'code',
    valueName: 'code',
    upperCaseLabel: true,
  });

  const updatedMessageTypeOptions = systemTypeOptions.map((item) => {
    if (item.value === 'all') {
      return { ...item, value: 'NOT' };
    }
    return item;
  });

  const { data: userList } = useGetAllUser({
    queryParams: {
      pageNumber: 1,
    },
    enabled: open,
  });

  const onChangeCondition = (condition: { key: string; value: string }) => {
    setFilter((prev) => {
      const { fromDate, toDate } = prev;
      return {
        fromDate,
        toDate,
        [condition.key]: condition.value,
        businessSystemCode: filter.businessSystemCode,
        format: filter.format,
      };
    });
  };

  const usersForSearchCreator = userList?.content?.map((user) => ({ title: user.name, value: user.name }));

  const { data: dataDetailTable, isLoading: loadingDetail } = useGetMessageByResourceId({
    resourceId: selectedRowData?.resourceId as number,
    isEnabled: open,
  });

  const handleResetForm = () => {
    handleClearSelect();
    setDataSearch(undefined);
    setFilter(commonMessageFilterDefaultValues);
    setResetDataSearch(!resetDataSearch);
    setFilter({ ...filter, businessSystemCode: '', format: '' });
    setValue('format', updatedMessageTypeOptions?.[0].value);
    setValue('businessSystemCode', '');
    setBusinessSystemCodeDesc('시스템 코드를 검색하면 코드가 입력됩니다.');
  };

  const onDateRangeChange = (dateRange: DateRangeType) => {
    const { startDate, endDate } = dateRange;
    setFilter((prev) => {
      return {
        ...prev,
        fromDate: convertToFullDate(startDate),
        toDate: convertToFullDate(endDate),
      };
    });
  };

  const areObjectsEqual = (object1: TMessageInquiry | undefined, object2: TMessageInquiry) => {
    return JSON.stringify(object1) === JSON.stringify(object2);
  };

  const handleSearchForm = () => {
    const format = watch('format');

    if (
      areObjectsEqual(dataSearch, {
        ...filter,
        businessSystemCode: systemCode,
        format: format,
      })
    ) {
      refetch();
    } else {
      setDataSearch({
        ...filter,
        businessSystemCode: systemCode,
        format: format,
      });
    }
    handleClearSelect();
  };

  const handleResetSearchInputModal = () => {
    setValue('businessSystemCode', '');
    setBusinessSystemCodeDesc('시스템 코드를 검색하면 코드가 입력됩니다.');
  };

  const title = modalTitleBaseMessageTypes[type as keyof typeof modalTitleBaseMessageTypes];

  useEffect(() => {
    setDataSearch({
      ...filter,
      businessSystemCode: filter.businessSystemCode || businessSystemCode,
      format: filter.format || format,
      all: '',
    });
    setValue('format', filter.format || format || updatedMessageTypeOptions?.[0].value);
    setValue('businessSystemCode', filter.businessSystemCode || businessSystemCode);
  }, [businessSystemCode, format]);

  useEffect(() => {
    setBusinessSystemCodeDesc(systemCodeData?.fullName || '시스템 코드를 검색하면 코드가 입력됩니다.');
  }, [systemCodeData]);

  return (
    <Box>
      <FormModal
        open={open}
        toggleOpen={handleModalVisible}
        ref={modalRef}
        title={title}
        size="xxxl"
        onClose={handleClose}
      >
        <Grid
          container
          maxHeight={maxModalBodyHeight}
        >
          <Grid
            item
            xs={6}
            height={maxModalBodyHeight}
            overflow={'auto'}
            paddingRight={3}
          >
            <FormContainer columns={1}>
              <FormControlContainer maxHeight="45px">
                <Stack>
                  <Controller
                    name="businessSystemCode"
                    control={control}
                    render={({ field: { value } }) => (
                      <SearchInputWithModal
                        inputSx={{ width: componentSize.dropdownSearchModal }}
                        labelSx={{
                          minWidth: '120px !important',
                          whiteSpace: 'pre-line',
                        }}
                        label={`업무시스템
                          코드/코드명`}
                        value={value}
                        placeholder="시스템 코드 검색"
                        description={businessSystemCodeDesc}
                        handleSearchIconClick={() => systemCodeModalRef?.current?.show()}
                        resetValue={handleResetSearchInputModal}
                        showReset={!!systemCode}
                      />
                    )}
                  />
                </Stack>
              </FormControlContainer>
              <FormControlContainer>
                <Stack alignContent="stretch">
                  <Controller
                    name="format"
                    control={control}
                    render={({ field: { onChange, value } }) => (
                      <SelectControlLabel
                        fullWidth
                        labelSx={{ minWidth: '120px !important', whiteSpace: 'pre-line' }}
                        label={'메시지 타입'}
                        options={updatedMessageTypeOptions as IOption[]}
                        value={value}
                        onChange={(value) => {
                          onChange(value);
                          setFilter({ ...filter, format: value });
                        }}
                      />
                    )}
                  />
                </Stack>
              </FormControlContainer>
              <FormControlContainer>
                <SearchInputAutocomplete
                  resetForm={resetDataSearch}
                  optionAutoComplete={usersForSearchCreator as AutoCompleteOptionType[]}
                  labelSx={{
                    minWidth: '120px',
                  }}
                  options={nameIdUserSearchOptions}
                  label="조회조건"
                  onChange={onChangeCondition}
                  selectSx={{ width: componentSize.dropdownSearchModal }}
                />
              </FormControlContainer>
              <FormControlContainer>
                <SearchDateRangeControl
                  labelSx={{
                    minWidth: '120px',
                  }}
                  label="조회기간"
                  monthDurations={[1, 3, 6, 12]}
                  onChange={onDateRangeChange}
                  value={{ startDate: filter.fromDate, endDate: filter.toDate }}
                />
              </FormControlContainer>
            </FormContainer>

            <Box
              display="flex"
              gap={3}
              justifyContent="flex-end"
              marginTop={4}
            >
              <Button
                variant="text"
                color="secondary"
                onClick={() => {
                  handleResetForm();
                }}
              >
                초기화
              </Button>
              <Button
                onClick={handleSearchForm}
                sx={{ width: componentSize.buttonSearchModal }}
              >
                검색
              </Button>
            </Box>
            <TableListModal
              isLoading={isLoading}
              messageList={convertDataTableList}
              onRowClick={(row) => setSelectedRowData(row)}
              totalCount={data?.totalElements || 0}
              tableInfo={tableFormData}
            />
          </Grid>
          <Grid
            height={maxModalBodyHeight}
            item
            xs={6}
            paddingLeft={4}
            overflow={'auto'}
          >
            <TableDetailModal
              dataDetail={(selectedRowData ? dataDetailTable : []) as MessageDetailDto | undefined}
              isLoading={loadingDetail}
            />
          </Grid>
        </Grid>
        <Box
          display="flex"
          justifyContent="flex-end"
          gap={3}
          paddingTop={4}
        >
          <Button
            variant="text"
            color="secondary"
            onClick={handleCloseMessageInquiryModal}
          >
            취소
          </Button>
          <Button
            variant="contained"
            onClick={() => {
              handleSubmit(dataDetailTable);
              modalRef?.current?.hide(undefined, undefined, false);
            }}
            disabled={!selectedRowData}
          >
            적용하기
          </Button>
        </Box>
      </FormModal>
      <SearchSystemCodeModal
        modalRef={systemCodeModalRef}
        onSubmit={(data: ISearchSystemCode) => {
          setFilter({ ...filter, businessSystemCode: data?.code });
          setValue('businessSystemCode', data.code);
          clearErrors('businessSystemCode');
          systemCodeModalRef?.current?.hide();
        }}
      />
    </Box>
  );
};

export default MessageInquiryModal;
