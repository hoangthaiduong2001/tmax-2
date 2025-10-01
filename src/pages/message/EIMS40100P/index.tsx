import { useEffect, useMemo, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';

import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import CheckIcon from '@mui/icons-material/Check';
import { Box, Button, Divider } from '@mui/material';
import { isEmpty } from 'class-validator';

import CommonCollapse from '@/components/molecules/commonCollapse';
import PageTitle from '@/components/molecules/pageTitle';
import { TMessageFieldDto, TMessageFieldTableDto } from '@/components/organisms/commonMessageTableForm/type';
import DetailResponseModule from '@/components/organisms/detailResponseModule';
import Header from '@/components/organisms/header';
import BasicInfoForm from '@/components/organisms/message/BasicInfoForm';
import { BasicInfoModel, EBasicInfoType } from '@/components/organisms/message/types';
import MessageInquiryModal from '@/components/organisms/modals/EIMS30105M';
import { checkIsAllGroupRowHasChild } from '@/components/organisms/table/tableForm/hook/useTableFormAction';

import {
  CommonMessageRelationDetailDto,
  ErrorResponseDto,
  GetCommonMessageHierarchyDataDto,
  MessageDetailDto,
  MessageDetailStateEnum,
  MessageExtendedPropertyDto,
  MessageTypeFieldDto,
  MessageTypeFieldTypeEnum,
  ParentMessageRelationDetailDto,
  SaveMessageCommonMessageRequestDto,
  SaveMessageParentMessageRequestDto,
} from '@/apis/generated/data-contracts';
import {
  useCreateMessage,
  useGetMessageByResourceId,
  useGetMessageInquiry,
  useGetValidateMessageByResourceId,
  useRegistMessage,
  useUpdateMessage,
} from '@/apis/hooks/message.hooks';
import { useGetMessageTypeByCode } from '@/apis/hooks/messageType.hook';
import { ImpactIcon, SaveAsIcon } from '@/assets/icons';
import ExtendedPropertiesSection from '@/pages/message/EIMS40100P/components/ExtendedPropertiesSection';
import MessageDetailFormTable from '@/pages/message/EIMS40100P/components/MessageDetailFormTable';
import MessageRelationDetailTable from '@/pages/message/EIMS40100P/components/MessageRelationDetailTable';
import {
  messageBasicInfoInitValues,
  messageCreateBreadcrumbs,
  messageEditBreadcrumbs,
} from '@/pages/message/EIMS40100P/const';
import { MessageBasicInfoModel, TableModel } from '@/pages/message/EIMS40100P/model';
import { ExtendedPropertiesTableModel } from '@/pages/message/EIMS40100P/type';
import { paths } from '@/routes/paths';
import { Alert } from '@/utils/alert';
import {
  convertBooleanString,
  formatDataMessageFields,
  overrideDefaultValue,
  removeEmptyProperties,
} from '@/utils/helpers/format';
import useDebounceTotalLength from '@/utils/hooks/useDebounceTotalLength';

import { messageTypeOptions } from '@/constants/common';
import { BooleanString } from '@/constants/enum';
import { errorMessages } from '@/constants/errorMessage';
import { PageActionsWrapper, PageContentWrapper, StyledPageContentSection } from '@/styled/components';
import { IDialogBaseRef } from '@/types/common';

const resolverBasicInfo = classValidatorResolver(BasicInfoModel);
const resolverTable = classValidatorResolver(TableModel);

const MessageCreatePage = () => {
  const params = useParams();
  const resourceId = params.id;
  const navigate = useNavigate();
  const [commonMessageState, setCommonMessageState] = useState<string>('init');
  const [topMessageState, setTopMessageState] = useState<string>('init');
  const topMessageInquiryModalRef = useRef<IDialogBaseRef>(null);
  const [errorData, setErrorData] = useState<ErrorResponseDto>();

  const { data: messageDetail } = useGetMessageByResourceId({ resourceId: Number(params.id) });

  const [isLoadCommonMessage, setIsLoadCommonMessage] = useState<boolean>(messageDetail ? true : false);

  const [commonMessages, setCommonMessages] = useState<CommonMessageRelationDetailDto[]>(
    messageDetail?.commonMessages?.map((commonMessage) => {
      return {
        resourceId: commonMessage.resourceId,
        sequence: commonMessage.sequence,
        format: commonMessage.format,
        messageId: commonMessage.messageId,
        messageFields: commonMessage.messageFields,
      } as CommonMessageRelationDetailDto;
    }) || []
  );

  const [topMessages, setTopMessages] = useState<ParentMessageRelationDetailDto[]>(
    messageDetail?.parentMessages?.map((parentMessage) => {
      return {
        resourceId: parentMessage.resourceId,
        format: parentMessage.format,
        messageId: parentMessage.messageId,
        messageFields: parentMessage.messageFields,
      } as ParentMessageRelationDetailDto;
    }) || []
  );

  const messageInfoInitValues = overrideDefaultValue(messageBasicInfoInitValues, {
    ...messageDetail,
    id: messageDetail?.messageId || '',
    totalLength:
      messageDetail?.messageFields?.reduce((previousValue, currentValue) => {
        return (previousValue = previousValue + Number(currentValue.length));
      }, 0) || 0,
    inUse: messageDetail?.inUse || messageDetail === undefined ? BooleanString.TRUE : BooleanString.FALSE,
    messageType: messageDetail?.formats ? messageDetail.formats[0] : '',
    extended:
      messageDetail?.properties
        ?.filter((property) => {
          return property.sequence === null;
        })
        .map((property) => {
          return { [property.key]: property.value };
        }) || [],
    explanation: messageDetail?.comments || '',
    versionInformation: messageDetail?.version || 0,
    useCommonMessage:
      messageDetail?.commonMessages && messageDetail?.commonMessages.length > 0
        ? BooleanString.TRUE
        : BooleanString.FALSE,
    useTopMessage:
      messageDetail?.parentMessages && messageDetail?.parentMessages?.length > 0
        ? BooleanString.TRUE
        : BooleanString.FALSE,
  });

  const tableDetailInitValues: TMessageFieldDto[] = formatDataMessageFields(
    messageDetail?.messageFields?.map((field) => {
      const {
        sequence,
        level,
        logicalName,
        physicalName,
        arraySize,
        fieldType,
        defaultValue = '',
        encryption,
        mask,
        length = '',
        decimalSize = '',
      } = field;
      return {
        ...{
          sequence,
          level,
          physicalName,
          logicalName,
          fieldType,
          length,
          decimalSize,
          arraySize,
          encryption: encryption ? 'true' : 'false',
          defaultValue,
          mask: mask ? 'true' : 'false',
          repeatType: (() => {
            const type = Number(field.arraySize);
            if (type === 0) {
              return 'Not';
            }

            if (type > 0) {
              return 'Fixed';
            }

            if (field.arraySize === undefined) {
              return 'Not';
            }

            return 'Available';
          })(),
          metaCheck: '',
        },
        ...field.properties?.reduce((acc, cur) => {
          return { ...acc, [cur.key]: cur.value };
        }, {}),
      };
    }) || [],
    'level',
    'fieldType'
  );

  const basicInfoFormRef = useForm({
    resolver: resolverBasicInfo,
    values: messageInfoInitValues,
  });

  const {
    formState: { isDirty: basicFormIsDirty },
  } = basicInfoFormRef;

  const tableDetailFormRef = useForm<TMessageFieldTableDto>({
    resolver: resolverTable,
    values: { formData: tableDetailInitValues || [] },
    mode: 'onChange',
  });

  const exInfoTableRef = useForm<ExtendedPropertiesTableModel>({
    values: {
      ExtendedProperties: (messageDetail?.properties || []).filter((value) => value.format === 'MESSAGE'),
    },
  });

  const { getValues } = exInfoTableRef;

  const {
    watch: tableDetailWatch,
    getValues: tableDetailGetValues,
    formState: { isValid: tableDetailIsValid, isDirty: tableIsDirty },
  } = tableDetailFormRef;

  const [businessSystemCode, messageType, useCommonMessage, useTopMessage] = basicInfoFormRef.watch([
    'businessSystemCode',
    'messageType',
    'useCommonMessage',
    'useTopMessage',
  ]);

  const formData = tableDetailWatch('formData');

  const { data: messageTypeData } = useGetMessageTypeByCode({ code: messageType });

  const extendedProperties: MessageTypeFieldDto[] = useMemo(() => {
    if (messageTypeData?.fields) {
      return messageTypeData?.fields;
    }
    return [];
  }, [messageTypeData?.fields]);

  const { mutate: createMessageExecute } = useCreateMessage(extendedProperties, messageType);
  const { mutate: registerMessageExecute } = useRegistMessage();
  const { mutate: updateMessageExecute } = useUpdateMessage(extendedProperties, messageType);
  const { data: validateData } = useGetValidateMessageByResourceId({
    resourceId,
    onError: (res) => {
      Alert(res.message || 'Something went wrong', 'Severe');
    },
  });

  const onSubmitForm = (values: BasicInfoModel) => {
    const messageFieldData = tableDetailGetValues('formData');
    const isAllGroupTypeHasChild = checkIsAllGroupRowHasChild(messageFieldData, 'level', 'fieldType', false); // true is use default alert. this is optional props

    if (isAllGroupTypeHasChild.length) {
      Alert('Group/Include type must have at least one child.', 'Severe');
      return;
    }

    messageFieldData.forEach((item, index) => {
      const {
        mask,
        level,
        logicalName,
        physicalName,
        arraySize,
        decimalSize,
        defaultValue,
        encryption,
        length,
        fieldType,
        properties,
        resourceId,
        include,
        comments,
        additionalProperties,
      } = item;

      messageFieldData[index] = removeEmptyProperties({
        sequence: index + 1,
        level: +level,
        logicalName,
        physicalName,
        fieldType,
        decimalSize,
        arraySize,
        mask,
        defaultValue,
        length,
        encryption,
        properties,
        resourceId,
        include,
        comments,
        additionalProperties,
      });
    });

    const {
      businessSystemCode,
      id,
      inUse,
      name,
      explanation = '',
      extended,
      messageType = '',
      totalLength,
      useCommonMessage,
      useTopMessage,
      versionInformation,
    } = values;
    const submitData: MessageBasicInfoModel = {
      businessSystemCode,
      id,
      messageType,
      inUse,
      name,
      totalLength,
      comments: explanation,
      version: versionInformation,
      useCommonMessage,
      useTopMessage,
      extended: [
        ...((extended || []).map((property) => {
          const key = Object.keys(property)[0];
          const value = property[key];
          return {
            key: key,
            value: value,
            format: messageType,
            label: extendedProperties.find((property) => property.code === key)?.name,
          } as MessageExtendedPropertyDto;
        }) || []),
        ...(getValues('ExtendedProperties').map((property) => {
          const { key, value, sequence, label } = property;
          return {
            key: key === '' ? label : key,
            value: value,
            format: 'MESSAGE',
            label: label,
            sequence: sequence,
          } as unknown as MessageExtendedPropertyDto;
        }) || []),
      ],
      commonMessages: commonMessages.map((message: CommonMessageRelationDetailDto) => {
        return {
          resourceId: message.resourceId,
          sequence: message.sequence,
          format: message.format,
        } as SaveMessageCommonMessageRequestDto;
      }),
      topMessages: topMessages.map((message: ParentMessageRelationDetailDto) => {
        return {
          resourceId: message.resourceId,
          format: message.format,
        } as SaveMessageParentMessageRequestDto;
      }),
      messageFields: messageFieldData,
      resourceId: Number(params.id),
    };
    messageDetail && messageDetail.state === 'REGISTERED'
      ? updateMessageExecute(submitData, {
          onSuccess(data) {
            if (data?.message?.resourceId) {
              Alert('Update successful!', 'Info');
              navigate(paths.integratedInquiry.messageDetail.replace(':id', `${data.message.resourceId}`), {
                replace: true,
              });
            }
          },
          onError(error) {
            Alert(error.message || 'Something went wrong!', 'Severe');
            setErrorData(error);
          },
        })
      : createMessageExecute(submitData, {
          onSuccess(data) {
            if (data.resourceId) {
              basicInfoFormRef.clearErrors('id');
              basicInfoFormRef.reset(values);
              tableDetailFormRef.reset({ formData: messageFieldData });
              exInfoTableRef.reset(exInfoTableRef.watch());
              !submitData.resourceId
                ? Alert('Create message successful!', 'Info')
                : Alert('Update message successful!', 'Info');
              navigate(paths.integratedInquiry.messageEdit.replace(':id', `${data.resourceId}`), {
                replace: true,
              });
            }
          },

          onError(error) {
            switch (error.errorCode) {
              case 'MSG_000':
                return basicInfoFormRef.setError('id', { message: errorMessages.duplicated });
            }
          },
        });
  };

  const onSubmitRegisterForm = () => {
    registerMessageExecute(
      { resourceId: Number(params.id) },
      {
        onSuccess(data) {
          if (data?.message?.resourceId) {
            Alert('Register successful', 'Info');
            navigate(paths.integratedInquiry.messageDetail.replace(':id', `${data.message.resourceId}`), {
              replace: true,
            });
          }
        },
        onError(error) {
          setErrorData(error);
          Alert(error.message || 'Something went wrong!', 'Severe');
        },
      }
    );
  };

  const searchCommonMessageTree = (tree: GetCommonMessageHierarchyDataDto) => {
    if (tree.upper !== null) {
      searchCommonMessageTree(tree.upper || {});
    }
    if (tree.commonMessage !== null) {
      const commonMessage = tree.commonMessage;
      setCommonMessages((prev: CommonMessageRelationDetailDto[]) => [
        ...prev,
        {
          resourceId: commonMessage?.resourceId,
          sequence: commonMessages.length + 1,
          format: messageType,
          messageId: commonMessage?.messageId,
          messageFields: commonMessage?.messageFields,
        } as CommonMessageRelationDetailDto,
      ]);
    }
  };

  useGetMessageInquiry({
    queryParams: {
      businessSystemCode: businessSystemCode,
      format: messageType,
    },
    onSuccess: (res) => {
      searchCommonMessageTree(res);
      setIsLoadCommonMessage(false);
    },
    onError: () => {
      setIsLoadCommonMessage(false);
    },
    enabled: isLoadCommonMessage,
  });

  const onOpenTopMessageModal = () => {
    topMessageInquiryModalRef.current?.show();
  };

  const initCommonMessage = () => {
    setCommonMessages([]);
  };

  const initTopMessage = () => {
    setTopMessages([]);
  };

  const handleSelectedTopMessage = (message: MessageDetailDto | undefined) => {
    setTopMessages([
      {
        resourceId: message?.resourceId || 0,
        format: message?.formats?.[0] || '',
        messageId: message?.messageId,
        messageFields: message?.messageFields || [],
      },
    ]);
  };

  const commonMessageStateList = {
    init: {
      subTile: '업무 시스템 코드와 메시지 타입을 선택해 주세요.',
      subTitleSlot: { color: 'rgb(158, 164, 172)' },
      endButton: {
        title: '공통메시지 불러오기',
        props: {
          disabled: true,
        },
      },
    },
    delete: {
      subTile: commonMessages[0]?.messageId,
      subTitleSlot: { color: 'rgb(158, 164, 172)' },
      endButton: {
        title: '불러온메시지 삭제',
        props: {
          variant: 'outlined',
          color: 'secondary',
          onClick: initCommonMessage,
        },
      },
    },
    get: {
      subTile: '공통메시지를 불러와주세요.',
      subTitleSlot: { color: 'rgb(158, 164, 172)' },
      endButton: {
        title: '공통메시지 불러오기',
        props: {
          variant: 'outlined',
          color: 'primary',
          onClick: () => {
            setIsLoadCommonMessage(true);
          },
        },
      },
    },
  };

  const topMessageStateList = {
    init: {
      subTile: '메시지 타입을 선택해 주세요.',
      subTitleSlot: { color: 'rgb(158, 164, 172)' },
      endButton: {
        title: '상위메시지 불러오기',
        props: {
          disabled: true,
        },
      },
    },
    delete: {
      subTile: topMessages[0]?.messageId,
      subTitleSlot: { color: 'rgb(158, 164, 172)' },
      endButton: {
        title: '불러온메시지 삭제',
        props: {
          variant: 'outlined',
          color: 'secondary',
          onClick: initTopMessage,
        },
      },
    },
    get: {
      subTile: '시스템 코드를 입력해주세요.',
      subTitleSlot: { color: 'rgb(158, 164, 172)' },
      endButton: {
        title: '상위메시지 불러오기',
        props: {
          variant: 'outlined',
          color: 'primary',
          onClick: onOpenTopMessageModal,
          disabled: !messageType,
        },
      },
    },
  };

  const totalLength = useDebounceTotalLength(formData);

  useEffect(() => {
    basicInfoFormRef.setValue('totalLength', Number(totalLength) || 0);
  }, [totalLength, JSON.stringify(formData)]);

  useEffect(() => {
    setCommonMessages([]);
    setTopMessages([]);
    basicInfoFormRef.setValue('extended', []);
  }, [messageType]);

  useEffect(() => {
    setCommonMessages([]);
  }, [businessSystemCode]);

  useEffect(() => {
    if (isEmpty(businessSystemCode) || messageType === messageTypeOptions[0].value) {
      setCommonMessageState('init');
    } else {
      commonMessages.length > 0 ? setCommonMessageState('delete') : setCommonMessageState('get');
    }
  }, [commonMessages]);

  useEffect(() => {
    if (messageType === messageTypeOptions[0].value) {
      setTopMessageState('init');
    } else {
      topMessages.length > 0 ? setTopMessageState('delete') : setTopMessageState('get');
    }
  }, [topMessages]);

  useEffect(() => {
    if (useCommonMessage === BooleanString.FALSE) {
      setCommonMessages([]);
    }
  }, [useCommonMessage]);

  useEffect(() => {
    if (useTopMessage === BooleanString.FALSE) {
      setTopMessages([]);
    }
  }, [useTopMessage]);

  useEffect(() => {
    setTopMessages(
      messageDetail?.parentMessages?.map((parentMessage) => {
        return {
          resourceId: parentMessage.resourceId,
          format: parentMessage.format,
          messageId: parentMessage.messageId,
          messageFields: parentMessage.messageFields,
        } as ParentMessageRelationDetailDto;
      }) || []
    );
  }, []);

  const isShowErrorData =
    (messageDetail?.state !== MessageDetailStateEnum.SAVED &&
      messageDetail?.state !== MessageDetailStateEnum.DELETED) ||
    errorData;

  return (
    <>
      <Header>
        <PageTitle
          breadcrumbs={messageDetail?.messageId ? messageEditBreadcrumbs : messageCreateBreadcrumbs}
          title={messageDetail?.messageId ? '메시지 편집' : '메시지 등록'}
          isShowBackIcon={!!messageDetail}
        />
        <PageActionsWrapper>
          <Button
            variant="contained"
            startIcon={<ImpactIcon />}
            size="large"
            disabled
          >
            영향도 분석하기
          </Button>
          {messageDetail &&
            messageDetail.state !== 'REGISTERED' && ( //등록이 된 메시지는 등록하기 버튼이 보이지 않음
              <Button
                disabled={
                  !(
                    basicInfoFormRef.formState.isValid &&
                    !basicInfoFormRef.formState.isDirty &&
                    tableDetailIsValid &&
                    !tableIsDirty &&
                    exInfoTableRef.formState.isValid &&
                    !exInfoTableRef.formState.isDirty
                  )
                }
                variant="contained"
                startIcon={<CheckIcon />}
                size="large"
                onClick={basicInfoFormRef.handleSubmit(onSubmitRegisterForm)}
              >
                등록하기
              </Button>
            )}
          <Button
            disabled={
              !basicInfoFormRef.watch('id') ||
              !!(!basicFormIsDirty && !tableIsDirty && !exInfoTableRef.formState.isDirty)
            }
            variant="contained"
            startIcon={<SaveAsIcon />}
            size="large"
            onClick={basicInfoFormRef.handleSubmit(onSubmitForm)}
          >
            저장하기
          </Button>
        </PageActionsWrapper>
      </Header>

      <PageContentWrapper>
        <BasicInfoForm
          formRef={basicInfoFormRef}
          type={EBasicInfoType.MESSAGE}
          extendedProperties={extendedProperties.filter(
            (extended) => extended.type === MessageTypeFieldTypeEnum.MESSAGE_PROPERTY
          )}
          isRegistered={(messageDetail && messageDetail.state === 'REGISTERED') || false}
          defaultValue={messageInfoInitValues}
        >
          {!!params.id && isShowErrorData && <DetailResponseModule errorData={errorData?.args?.[0] || validateData} />}
        </BasicInfoForm>

        <ExtendedPropertiesSection controlForm={exInfoTableRef} />

        <StyledPageContentSection
          marginTop
          sx={{ paddingX: 0 }}
        >
          {/* 공통메시지 */}
          {convertBooleanString(useCommonMessage) && (
            <Box paddingX={5}>
              <CommonCollapse
                title="공통메시지"
                required
                subTile={commonMessageStateList[commonMessageState].subTile}
                subTitleSlot={commonMessageStateList[commonMessageState].subTitleSlot}
                endButton={commonMessageStateList[commonMessageState].endButton}
              >
                <MessageRelationDetailTable data={commonMessages[0] || {}} />
              </CommonCollapse>
              {commonMessages
                .filter((value, index) => index > 0)
                .map((value) => {
                  return (
                    <CommonCollapse
                      key={value.messageId}
                      title="공통메시지"
                      subTile={value.messageId}
                      subTitleSlot={commonMessageStateList[commonMessageState].subTitleSlot}
                    >
                      <MessageRelationDetailTable data={value || {}} />
                    </CommonCollapse>
                  );
                })}
            </Box>
          )}

          {/* 상위메시지 */}
          {convertBooleanString(useTopMessage) && (
            <Box
              marginTop={convertBooleanString(useCommonMessage) ? 7 : 0}
              paddingX={5}
            >
              <CommonCollapse
                title="상위메시지"
                required
                subTile={topMessageStateList[topMessageState].subTile}
                subTitleSlot={topMessageStateList[topMessageState].subTitleSlot}
                endButton={topMessageStateList[topMessageState].endButton}
              >
                <MessageRelationDetailTable data={topMessages[0] || {}} />
              </CommonCollapse>
              {topMessages
                .filter((value, index) => index > 0)
                .map((value) => {
                  return (
                    <CommonCollapse
                      key={value.messageId}
                      title="상위메시지"
                      subTile={value.messageId}
                      subTitleSlot={topMessageStateList[topMessageState].subTitleSlot}
                    >
                      <MessageRelationDetailTable data={value || {}} />
                    </CommonCollapse>
                  );
                })}
            </Box>
          )}
          {(convertBooleanString(useCommonMessage) || convertBooleanString(useTopMessage)) && (
            <Divider
              variant="fullWidth"
              sx={{ marginTop: 5 }}
            />
          )}
          <Box paddingX={5}>
            <MessageDetailFormTable
              tableUseForm={tableDetailFormRef}
              extendedProperties={extendedProperties.filter(
                (extended) => extended.type === MessageTypeFieldTypeEnum.FIELD_PROPERTY
              )}
              businessSystemCode={businessSystemCode}
              messageType={messageType}
            />
          </Box>
        </StyledPageContentSection>
      </PageContentWrapper>

      <MessageInquiryModal
        type="topMessageInquiry"
        modalRef={topMessageInquiryModalRef}
        handleSubmit={handleSelectedTopMessage}
        businessSystemCode={businessSystemCode}
        format={messageType}
      />
    </>
  );
};
export default MessageCreatePage;
