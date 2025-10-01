import { useEffect, useState } from 'react';
import { useFormContext } from 'react-hook-form';

import { Box } from '@mui/material';
import { isEmpty } from 'class-validator';

import CommonCollapse from '@/components/molecules/commonCollapse';

import { CommonMessageRelationDetailDto, GetCommonMessageHierarchyDataDto } from '@/apis/generated/data-contracts';
import { useGetMessageInquiry } from '@/apis/hooks/message.hooks';
import { IControl, triggerModel } from '@/pages/interface/EIMS50100P/type';
import MessageRelationDetailTable from '@/pages/message/EIMS40100P/components/MessageRelationDetailTable';

import { messageTypeOptions } from '@/constants/common';
import { BooleanString } from '@/constants/enum';

const CommonMessage = ({
  controlForm,
  systemType,
  position,
}: IControl & { systemType: string } & { position: string }) => {
  const system = systemType === 'source' ? 'sourceSystem' : 'targetSystem';
  const messagePosition = position === 'request' ? 'requestMessage' : 'responseMessage';
  const triggerControlForm = useFormContext<triggerModel>();

  const listener = triggerControlForm.watch(`${system}.${messagePosition}`);

  const { watch, getValues } = controlForm;
  const businessSystemCode = watch(`${system}.code`);

  const [messageType, useCommonMessage] = watch([
    `${system}.${messagePosition}.messageType`,
    `${system}.${messagePosition}.useCommonMessage`,
  ]);

  const [isLoadCommonMessage, setIsLoadCommonMessage] = useState<boolean>();
  const [commonMessageState, setCommonMessageState] = useState<string>('init');
  const [commonMessages, setCommonMessages] = useState<CommonMessageRelationDetailDto[]>([]);
  const initCommonMessage = () => {
    setCommonMessages([]);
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

  useEffect(() => {
    setCommonMessages([]);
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
    if (useCommonMessage === BooleanString.FALSE) {
      setCommonMessages([]);
    }
  }, [useCommonMessage]);

  useEffect(() => {
    if (listener) {
      setCommonMessages(
        getValues(`${system}.${messagePosition}.commonMessageList`)?.map((commonMessage) => {
          return {
            resourceId: commonMessage.resourceId,
            sequence: commonMessage.sequence,
            format: commonMessage.format,
            messageId: commonMessage.messageId,
            messageFields: commonMessage.messageFields,
          } as CommonMessageRelationDetailDto;
        }) || []
      );
    }
  }, [listener]);

  return (
    <Box marginTop={7}>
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
  );
};

export default CommonMessage;
