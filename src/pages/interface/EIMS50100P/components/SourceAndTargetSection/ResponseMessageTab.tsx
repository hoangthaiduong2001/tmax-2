import { useEffect, useMemo, useRef, useState } from 'react';
import { Path, useFormContext } from 'react-hook-form';

import RefreshIcon from '@mui/icons-material/Refresh';
import { Box, Button, IconButton, Stack, Tooltip, Typography } from '@mui/material';

import BasicInfoView from '@/components/organisms/message/BasicInfoView';
import { initialMessageBasicInfoValue } from '@/components/organisms/modals/const';
import MessageInquiryModal from '@/components/organisms/modals/EIMS30105M';

import { MessageDetailDto, MessageTypeFieldDto, MessageTypeFieldTypeEnum } from '@/apis/generated/data-contracts';
import { useGetMessageTypeByCode } from '@/apis/hooks/messageType.hook';
import { CheckIcon } from '@/assets/icons';
import MessageDetailTable from '@/pages/integrated-inquiry/EIMS60101P/components/MessageDetailTable';
import { basicInfoFirstBlock } from '@/pages/integrated-inquiry/EIMS60101P/constants';
import MessageDetailFormTable from '@/pages/interface/EIMS50100P/components/SourceAndTargetSection/MessageDetailFormTable';
import SourceMessageBasicInformation from '@/pages/interface/EIMS50100P/components/SourceAndTargetSection/SourceMessage';
import {
  IControl,
  InterfaceModel,
  MessageBasicInformationProps,
  triggerModel,
} from '@/pages/interface/EIMS50100P/type';

import { basicInfoViewType, messageTypeOptions } from '@/constants/common';
import { BooleanString } from '@/constants/enum';
import { IDialogBaseRef } from '@/types/common';

const ResponseMessageTab = ({ controlForm, systemType, openMappingModal }: IControl & { systemType: string }) => {
  const triggerControlForm = useFormContext<triggerModel>();

  const system = systemType === 'source' ? 'sourceSystem' : 'targetSystem';
  const oppositeSystem = systemType === 'source' ? 'targetSystem' : 'sourceSystem';

  const [listener, refetchMappingKey, ...metaCheck] = triggerControlForm.watch([
    `${system}.responseMessage`,
    'mappingRefetchKey',
    'metaCheck.sourceSystem.requestMessage',
    'metaCheck.sourceSystem.responseMessage',
    'metaCheck.targetSystem.requestMessage',
    'metaCheck.targetSystem.responseMessage',
  ]);

  const { watch, setValue, getValues } = controlForm;

  const [messageType, businessSystemCode] = watch([
    `${system}.responseMessage.messageType`,
    `${system}.code`,
  ] as Path<InterfaceModel>[]);

  const [messageData, setMessageData] = useState<MessageBasicInformationProps>();

  const executeModalRef = useRef<IDialogBaseRef>(null);
  const [messageState, setMessageState] = useState<string>('get');
  const [messageDetail, setMessageDetail] = useState<MessageDetailDto>();

  const handleOpenModal = () => {
    executeModalRef.current?.show();
  };

  const messageStateList = {
    delete: {
      title: '불러온메시지 삭제',
      onClick: () => {
        setMessageDetail({} as MessageDetailDto);
        setValue(`${system}.responseMessage`, initialMessageBasicInfoValue);

        triggerControlForm.setValue(`${system}.responseMessage`, new Date().toISOString());
      },
    },
    get: {
      title: '메시지 불러오기',
      onClick: handleOpenModal,
    },
  };

  const { data: messageTypeData } = useGetMessageTypeByCode({ code: messageData?.messageType || 'NOT' });

  const extendedProperties: MessageTypeFieldDto[] = useMemo(() => {
    if (messageTypeData?.fields) {
      return messageTypeData?.fields;
    }
    return [];
  }, [messageTypeData?.fields]);

  const isDisableMappingModal = useMemo(() => {
    return metaCheck?.some((item) => !item);
  }, [metaCheck]);

  useEffect(() => {
    if (listener) {
      const newMessageData = getValues(`${system}.responseMessage`);
      setMessageData(newMessageData);
    }
  }, [listener]);

  useEffect(() => {
    messageData?.messageId ? setMessageState('delete') : setMessageState('get');
  }, [messageData]);

  const isHasMappingData = useMemo(() => {
    const requestMapping = controlForm.getValues('requestMapping');
    const responseMapping = controlForm.getValues('responseMapping');

    return !!(requestMapping && responseMapping);
  }, [refetchMappingKey]);

  return (
    <>
      <Stack
        justifyContent="space-between"
        alignItems="center"
        marginTop="20px"
        marginBottom="8px"
      >
        <Typography variant="contentTitle">응답메시지</Typography>
        <Stack
          gap="8px"
          sx={{
            '.MuiButtonBase-root': {
              padding: '4px 9px',
            },
            '.MuiIconButton-root': {
              padding: '4px 8px',
              borderRadius: '4px',
              height: '100%',
              svg: {
                fontSize: '18px',
                path: {
                  fill: '#000',
                },
              },
            },
          }}
          alignItems="center"
        >
          <Button
            variant="outlined"
            onClick={() => {
              setValue(`${system}.responseMessage`, getValues(`${oppositeSystem}.responseMessage`));
            }}
          >
            {systemType === 'source' ? '타겟 응답 메시지 복사' : '소스 응답 메시지 복사'}
          </Button>
          <Button
            variant="outlined"
            onClick={messageStateList[messageState].onClick}
          >
            {messageStateList[messageState].title}
          </Button>

          <Button
            disabled={!messageData?.messageFields?.length || isDisableMappingModal}
            onClick={openMappingModal}
            startIcon={isHasMappingData && <CheckIcon />}
          >
            {isHasMappingData ? '매핑완료' : '매핑하기'}
          </Button>
          <Tooltip title="초기화">
            <IconButton>
              <RefreshIcon />
            </IconButton>
          </Tooltip>
        </Stack>
      </Stack>

      {messageData?.resourceId ? (
        <BasicInfoView
          data={messageDetail || ({} as MessageDetailDto)}
          firstBlockFields={basicInfoFirstBlock}
          type={basicInfoViewType.Message}
        />
      ) : (
        <SourceMessageBasicInformation
          controlForm={controlForm}
          systemType={systemType}
          position="response"
          extendedProperties={extendedProperties.filter(
            (extended) => extended.type === MessageTypeFieldTypeEnum.MESSAGE_PROPERTY
          )}
        />
      )}

      <Box marginTop={6}>
        {messageData?.resourceId ? (
          <MessageDetailTable data={messageDetail || ({} as MessageDetailDto)} />
        ) : (
          <MessageDetailFormTable
            key={`${system}.responseMessage.messageFieldTable`}
            tableUseForm={controlForm}
            messagePath="responseMessage"
            extendedProperties={extendedProperties.filter(
              (extended) => extended.type === MessageTypeFieldTypeEnum.FIELD_PROPERTY
            )}
            systemPath={system}
            tableTitle={
              <Typography
                variant="sectionTitle"
                display="flex"
              >
                메시지 상세 정보
                <Typography
                  variant="body1"
                  color="primary"
                  fontWeight={(theme) => theme.typography.fontWeightBold}
                >
                  &nbsp;*
                </Typography>
              </Typography>
            }
          />
        )}
      </Box>
      <MessageInquiryModal
        modalRef={executeModalRef}
        handleSubmit={(data) => {
          setMessageDetail(data);
          setValue(`${system}.responseMessage`, {
            ...data,
            messageType: data?.formats ? data.formats[0] : messageTypeOptions[0].value,
            useCommonMessage:
              data?.commonMessages && data?.commonMessages.length > 0 ? BooleanString.TRUE : BooleanString.FALSE,
            useTopMessage:
              data?.parentMessages && data?.parentMessages?.length > 0 ? BooleanString.TRUE : BooleanString.FALSE,
            commonMessageList: data?.commonMessages,
            parentMessageList: data?.parentMessages,
          } as MessageBasicInformationProps);
        }}
        type="messageInquiry"
        businessSystemCode={businessSystemCode as string}
        format={messageType as string}
      />
    </>
  );
};

export default ResponseMessageTab;
