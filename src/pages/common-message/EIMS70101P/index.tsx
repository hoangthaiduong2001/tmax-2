import { useEffect, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';

import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import SaveAsIcon from '@mui/icons-material/SaveAs';
import { Button } from '@mui/material';

import PageContentWrapper from '@/components/molecules/pageContentWrapper';
import PageTitle from '@/components/molecules/pageTitle';
import { TMessageFieldDto, TMessageFieldTableDto } from '@/components/organisms/commonMessageTableForm/type';
import Header from '@/components/organisms/header';
import BasicInfoForm from '@/components/organisms/message/BasicInfoForm';
import { BasicInfoModel, EBasicInfoType } from '@/components/organisms/message/types';
import { checkIsAllGroupRowHasChild } from '@/components/organisms/table/tableForm/hook/useTableFormAction';

import {
  MessageExtendedPropertyDto,
  MessageTypeFieldDto,
  MessageTypeFieldTypeEnum,
} from '@/apis/generated/data-contracts';
import {
  useCreateMessage,
  useGetMessageByResourceId,
  useRegistMessage,
  useUpdateMessage,
} from '@/apis/hooks/message.hooks';
import { useGetMessageTypeByCode } from '@/apis/hooks/messageType.hook';
import { CheckIcon } from '@/assets/icons';
import TableCommonMessageForm from '@/pages/common-message/components/TableDetailForm';
import { createCommonMessageBreadcrumb, editCommonMessageBreadcrumb } from '@/pages/common-message/const';
import { messageBasicInfoInitValues, messageTypeOptions } from '@/pages/message/EIMS40100P/const';
import { MessageBasicInfoModel, TableModel } from '@/pages/message/EIMS40100P/model';
import { paths } from '@/routes/paths';
import { Alert } from '@/utils/alert';
import { formatDataMessageFields, overrideDefaultValue, removeEmptyProperties } from '@/utils/helpers/format';

import { BooleanString } from '@/constants/enum';
import { errorMessages } from '@/constants/errorMessage';
import { PageActionsWrapper } from '@/styled/components';

const resolverBasicInfo = classValidatorResolver(BasicInfoModel);
const resolverTable = classValidatorResolver(TableModel);

const CommonMessageCreate = () => {
  const params = useParams();
  const navigate = useNavigate();

  const { data: messageDetail, isFetching: isFetchingMessageDetail } = useGetMessageByResourceId({
    resourceId: Number(params.id),
  });

  const basicInfoInitValues = overrideDefaultValue(messageBasicInfoInitValues, {
    ...messageDetail,
    id: messageDetail?.messageId || '',
    totalLength:
      messageDetail?.messageFields?.reduce((previousValue, currentValue) => {
        return (previousValue = previousValue + Number(currentValue.length));
      }, 0) || 0,
    inUse: messageDetail?.inUse ? BooleanString.TRUE : BooleanString.FALSE,
    messageType: messageDetail?.formats ? messageDetail.formats[0] : messageTypeOptions[0].value,
    explanation: messageDetail?.comments || '',
    versionInformation: messageDetail?.version || 0,
  });

  const tableDetailInitValues: TMessageFieldDto[] = formatDataMessageFields(
    messageDetail?.messageFields?.map((field) => {
      return {
        ...{
          sequence: field.sequence,
          level: field.level,
          physicalName: field.physicalName,
          logicalName: field.logicalName,
          fieldType: field.fieldType as string,
          length: field.length || '',
          decimal: field.decimalSize || '',
          default: field.defaultValue || '',
          repeatType: (() => {
            const type = Number(field.arraySize);
            if (type === 0) {
              //field.arraySize: ex) '', ,0
              return 'Not';
            } else if (type > 0) {
              //field.arraySzie: number
              return 'Fixed';
            } else {
              //field.arraySzie: undefined, string
              if (field.arraySize === undefined) {
                return 'Not';
              }
              return 'Avariable';
            }
          })(),
          repeatTimes: field.arraySize || '',
          masking: field.mask ? 'true' : 'false',
          fieldEncrypt: field.encryption ? 'true' : 'false',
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
    values: basicInfoInitValues,
  });

  const tableDetailFromRef = useForm<TMessageFieldTableDto>({
    resolver: resolverTable,
    values: { formData: tableDetailInitValues ?? [] },
    mode: 'onChange',
  });

  const messageType = basicInfoFormRef.watch('messageType');
  const formData = tableDetailFromRef.watch('formData');

  const { data: messageTypeData } = useGetMessageTypeByCode({ code: messageType });

  const extendedProperties: MessageTypeFieldDto[] = useMemo(() => {
    if (messageTypeData?.fields) {
      return messageTypeData?.fields;
    }
    return [];
  }, [messageTypeData?.fields]);

  const { mutate: createMessageExecute } = useCreateMessage(extendedProperties, messageType);
  const { mutate: registMessageExecute } = useRegistMessage();
  const { mutate: updateMessageExecute } = useUpdateMessage(extendedProperties, messageType);

  const onSubmitForm = (values: BasicInfoModel) => {
    const messageFieldData = tableDetailFromRef.getValues('formData');

    const isAllGroupTypeHasChild = checkIsAllGroupRowHasChild(messageFieldData, 'level', 'fieldType', false); // true is use default alert. this is optional props

    if (isAllGroupTypeHasChild.length) {
      //modify your alert here
      Alert('Group/Include type must have at least one child.', 'Severe');
      return;
    }

    messageFieldData.map((item, index) => {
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

    const data: MessageBasicInfoModel = {
      ...values,
      comments: values.explanation,
      version: values.versionInformation,
      extended:
        Object.entries(Object(values.extended)).map((property) => {
          const [key, value] = property;
          return { key: key, value: value, format: messageType, label: value } as MessageExtendedPropertyDto;
        }) || [],
      messageFields: messageFieldData,
      resourceId: Number(params.id),
    };

    messageDetail && messageDetail.state === 'REGISTERED'
      ? updateMessageExecute(data)
      : createMessageExecute(data, {
          onSuccess(data) {
            if (data.resourceId) {
              basicInfoFormRef.clearErrors('id');
              navigate(`/common-message/${data.resourceId}/edit`);
            }
          },
          onError(error) {
            switch (error.errorCode) {
              case 'MSG_000':
                return basicInfoFormRef.setError('id', { message: errorMessages.duplicated });
            }
          },
        });
    return;
  };

  const onSubmitRegisterForm = () => {
    registMessageExecute({ resourceId: Number(params.id) });
  };

  useEffect(() => {
    const length = formData?.reduce((previousValue, currentValue) => {
      return (previousValue = previousValue + Number(currentValue.length));
    }, 0);

    basicInfoFormRef.setValue('totalLength', length);
  }, [JSON.stringify(formData)]);

  useEffect(() => {
    if (params.id && !messageDetail && !isFetchingMessageDetail) {
      Alert('Message not found!', 'Severe');
      navigate(paths.commonMessage.index, { replace: true });
    }
  }, [messageDetail]);

  return (
    <>
      <Header>
        <PageTitle
          breadcrumbs={messageDetail?.resourceId ? editCommonMessageBreadcrumb : createCommonMessageBreadcrumb}
          title={messageDetail?.resourceId ? '공통메시지 편집' : '공통메시지 등록'}
        />
        <PageActionsWrapper>
          {messageDetail && messageDetail.state !== 'REGISTERED' && (
            <Button
              disabled={!(basicInfoFormRef.formState.isValid && tableDetailFromRef.formState.isValid)}
              variant="contained"
              startIcon={<CheckIcon />}
              size="large"
              onClick={basicInfoFormRef.handleSubmit(onSubmitRegisterForm)}
            >
              등록하기
            </Button>
          )}
          <Button
            disabled={!basicInfoFormRef.watch('id')}
            variant="contained"
            startIcon={<SaveAsIcon />}
            size="large"
            onClick={() => {
              onSubmitForm(basicInfoFormRef.getValues());
            }}
          >
            저장하기
          </Button>
        </PageActionsWrapper>
      </Header>

      <PageContentWrapper>
        <BasicInfoForm
          formRef={basicInfoFormRef}
          type={EBasicInfoType.COMMON_MESSAGE}
          extendedProperties={extendedProperties.filter(
            (extended) => extended.type === MessageTypeFieldTypeEnum.MESSAGE_PROPERTY
          )}
          isRegistered={(messageDetail && messageDetail.state === 'REGISTERED') || false}
        />

        <TableCommonMessageForm
          tableUseForm={tableDetailFromRef}
          extendedProperties={extendedProperties.filter(
            (extended) => extended.type === MessageTypeFieldTypeEnum.FIELD_PROPERTY
          )}
        />
      </PageContentWrapper>
    </>
  );
};

export default CommonMessageCreate;
