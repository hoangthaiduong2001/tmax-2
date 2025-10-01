import { useEffect, useRef, useState } from 'react';
import { useFormContext } from 'react-hook-form';

import { Box } from '@mui/material';

import CommonCollapse from '@/components/molecules/commonCollapse';
import TopMessageInquiryModal from '@/components/organisms/modals/EIMS30107M';

import { MessageDetailDto, ParentMessageRelationDetailDto } from '@/apis/generated/data-contracts';
import { IControl, triggerModel } from '@/pages/interface/EIMS50100P/type';
import MessageRelationDetailTable from '@/pages/message/EIMS40100P/components/MessageRelationDetailTable';

import { messageTypeOptions } from '@/constants/common';
import { BooleanString } from '@/constants/enum';
import { IDialogBaseRef } from '@/types/common';

const TopMessage = ({
  controlForm,
  systemType,
  position,
}: IControl & { systemType: string } & { position: string }) => {
  const system = systemType === 'source' ? 'sourceSystem' : 'targetSystem';
  const messagePosition = position === 'request' ? 'requestMessage' : 'responseMessage';
  const triggerControlForm = useFormContext<triggerModel>();

  const listener = triggerControlForm.watch(`${system}.${messagePosition}`);

  const { watch, getValues } = controlForm;

  const [messageType, useTopMessage] = watch([
    `${system}.${messagePosition}.messageType`,
    `${system}.${messagePosition}.useTopMessage`,
  ]);

  const [topMessageState, setTopMessageState] = useState<string>('init');
  const [topMessages, setTopMessages] = useState<ParentMessageRelationDetailDto[]>([]);
  const topMessageInquiryModalRef = useRef<IDialogBaseRef>(null);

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

  const onOpenTopMessageModal = () => {
    topMessageInquiryModalRef.current?.show();
  };

  const initTopMessage = () => {
    setTopMessages([]);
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
      subTile: '상위메시지를 불러와주세요.',
      subTitleSlot: { color: 'rgb(158, 164, 172)' },
      endButton: {
        title: '상위메시지 불러오기',
        props: {
          variant: 'outlined',
          color: 'primary',
          onClick: onOpenTopMessageModal,
        },
      },
    },
  };

  useEffect(() => {
    setTopMessages([]);
  }, [messageType]);

  useEffect(() => {
    if (messageType === messageTypeOptions[0].value) {
      setTopMessageState('init');
    } else {
      topMessages.length > 0 ? setTopMessageState('delete') : setTopMessageState('get');
    }
  }, [topMessages]);

  useEffect(() => {
    if (useTopMessage === BooleanString.FALSE) {
      setTopMessages([]);
    }
  }, [useTopMessage]);

  useEffect(() => {
    if (listener) {
      setTopMessages(
        getValues(`${system}.${messagePosition}.parentMessageList`)?.map((parentMessage) => {
          return {
            resourceId: parentMessage.resourceId,
            format: parentMessage.format,
            messageId: parentMessage.messageId,
            messageFields: parentMessage.messageFields,
          } as ParentMessageRelationDetailDto;
        }) || []
      );
    }
  }, [listener]);

  return (
    <>
      <Box marginTop={7}>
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
      <TopMessageInquiryModal
        modalRef={topMessageInquiryModalRef}
        handleSubmit={handleSelectedTopMessage}
      />
    </>
  );
};

export default TopMessage;
