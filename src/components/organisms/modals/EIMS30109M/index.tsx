import { useEffect, useState } from 'react';

import { Button, Stack, Tab, Tabs } from '@mui/material';

import TabLabel from '@/components/organisms/modals/EIMS30109M/components/TabLabel';
import { columnViewOptions, ETabName, mappingTabProps } from '@/components/organisms/modals/EIMS30109M/constants';
import { TMessageMappingProps } from '@/components/organisms/modals/EIMS30109M/types';
import FormModal from '@/components/organisms/modals/FormModal';
import TableMapping from '@/components/organisms/table/tableMapping';
import useEdges from '@/components/organisms/table/tableMapping/hooks/useEdges';

import { LinkDto, MappingDto, MappingMappingTypeEnum, MessageFieldDto } from '@/apis/generated/data-contracts';

import { maxModalBodyHeightWitExtra } from '@/constants/maxModalBodyHeight';
import { IPlainObject } from '@/types/common';

//*******************************************************************************//
//***************************/ ***_EXAMPLE_CODE_*** \ ***************************//
// const const [data, setData] = useState<MappingDataType>();                    //
// const interfaceDetail:InterfaceDefinitionDto =.....                                                                              //
//                                                                               //
// <MessageMapping<sourceTargetSystemType, MappingDataType>                      //
//    modalRef={messageReviewModalRef}                                           //
//    sourceSystem={interfaceDetail.sourceSystem}                                //
//    targetSystem={interfaceDetail.targetSystem}                                //
//    handleConfirm={(data:MappingDataType) => { setMappingData(data) }}         //
//    mappingData={data as MappingDataType}                                     //
// />                                                                            //
//*******************************************************************************//

type TMappingDataDefault = {
  requestMapping?: MappingDto;
  responseMapping?: MappingDto;
};

const MessageMapping = <
  TSystem extends IPlainObject = IPlainObject,
  TMappingData extends IPlainObject & TMappingDataDefault = TMappingDataDefault
>({
  handleClose,
  handleConfirm,
  modalRef,
  sourceSystem,
  targetSystem,
  mappingData,
  levelFieldName = 'level',
  mappingKey = 'INDEX_MAPPING',
}: TMessageMappingProps<TSystem, TMappingData>) => {
  const [tab, setTab] = useState(0);
  const [open, setOpen] = useState(false);

  const {
    edges: requestEdges,
    actions: requestActions,
    nodeConnectedList: requestNodeConnectedList,
    mappingRuleType: requestMappingRuleType,
  } = useEdges<MessageFieldDto>({
    sources: sourceSystem?.requestMessage?.messageFields || [],
    targets: targetSystem?.requestMessage?.messageFields || [],
    key: mappingKey,
    fieldAutoMapping: 'physicalName',
    mappingRuleType: mappingData?.requestMapping?.mappingRuleType,
    initialEdges: mappingData?.requestMapping?.linkList?.map(({ fromFieldPhysicalName, toFieldPhysicalName }) => ({
      source: String(fromFieldPhysicalName),
      target: String(toFieldPhysicalName),
    })),
  });

  const {
    edges: responseEdges,
    actions: responseActions,
    nodeConnectedList: responseNodeConnectedList,
    mappingRuleType: responseMappingRuleType,
  } = useEdges<MessageFieldDto>({
    sources: sourceSystem?.responseMessage?.messageFields || [],
    targets: targetSystem?.responseMessage?.messageFields || [],
    key: mappingKey,
    reverse: true,
    fieldAutoMapping: 'physicalName',
    mappingRuleType: mappingData?.responseMapping?.mappingRuleType,
    initialEdges: mappingData?.responseMapping?.linkList?.map(({ fromFieldPhysicalName, toFieldPhysicalName }) => ({
      source: String(fromFieldPhysicalName),
      target: String(toFieldPhysicalName),
    })),
  });

  const handleChangeTab = (_event: React.SyntheticEvent, newValue: number) => {
    setTab(newValue);
  };

  const onVisibleModal = (isOpen: boolean) => {
    requestActions.resetEdges();
    responseActions.resetEdges();
    setOpen(isOpen);
  };

  useEffect(() => {
    if (tab === ETabName.response) {
      requestActions.clearEdgesLine();
    } else {
      responseActions.clearEdgesLine();
    }
    const onChangeTab = setTimeout(() => {
      if (tab === ETabName.response) {
        responseActions.repaintEdges();
      } else {
        requestActions.repaintEdges();
      }
    }, 100);
    return () => {
      clearTimeout(onChangeTab);
    };
  }, [tab]);

  const onConfirm = () =>
    handleConfirm?.({
      requestMapping: {
        mappingType: MappingMappingTypeEnum.REQUEST,
        linkList: requestEdges
          .filter(({ isTempLine }) => !isTempLine)
          .map<LinkDto>((link) => ({
            fromFieldPhysicalName: link.source,
            toFieldPhysicalName: link.target,
          })),
        mappingRuleType: requestMappingRuleType,
      },
      responseMapping: {
        mappingType: MappingMappingTypeEnum.RESPONSE,
        linkList: responseEdges
          .filter(({ isTempLine }) => !isTempLine)
          .map<LinkDto>((link) => ({
            fromFieldPhysicalName: link.source,
            toFieldPhysicalName: link.target,
          })),
        mappingRuleType: responseMappingRuleType,
      },
    } as TMappingData);

  return (
    <FormModal
      open={open}
      toggleOpen={onVisibleModal}
      ref={modalRef}
      title="메시지 매핑"
      size="xxxl"
      fullHeight
    >
      <Stack
        direction="column"
        sx={{
          overflowX: 'hidden',
        }}
        height="100%"
      >
        <Tabs
          className="mainTab"
          value={tab}
          onChange={handleChangeTab}
          variant="fullWidth"
          TabIndicatorProps={{
            sx: { backgroundColor: (theme) => theme.palette.border['03'] },
          }}
        >
          <Tab
            label={
              <TabLabel
                title="요청메시지"
                isActive={tab === ETabName.request}
                isCompleted={!!requestEdges.length}
              />
            }
            {...mappingTabProps(0, tab)}
          />
          <Tab
            label={
              <TabLabel
                title="응답메시지"
                isActive={tab === ETabName.response}
                isCompleted={!!responseEdges.length}
              />
            }
            {...mappingTabProps(1, tab)}
          />
        </Tabs>
        <Stack
          direction="column"
          sx={{
            overflowX: 'hidden',
          }}
          height={maxModalBodyHeightWitExtra('28px')}
        >
          {tab === ETabName.request && (
            <TableMapping<MessageFieldDto>
              sourcesConfig={{
                primaryKey: 'resourceId',
                rows: sourceSystem?.requestMessage?.messageFields || [],
                columnOptions: columnViewOptions,
                tableName: 'requestSourceTable',
              }}
              targetsConfig={{
                primaryKey: 'resourceId',
                rows: targetSystem?.requestMessage?.messageFields || [],
                columnOptions: columnViewOptions,
                tableName: 'requestTargetTable',
              }}
              edges={requestEdges}
              edgeActions={requestActions}
              nodeConnectedList={requestNodeConnectedList}
              levelFieldName={levelFieldName}
              mappingKey={mappingKey}
            />
          )}

          {tab === ETabName.response && (
            <TableMapping<MessageFieldDto>
              sourcesConfig={{
                primaryKey: 'sequence',
                rows: targetSystem?.responseMessage?.messageFields || [],
                columnOptions: columnViewOptions,
                tableName: 'responseSourceTable',
              }}
              targetsConfig={{
                primaryKey: 'sequence',
                rows: sourceSystem?.responseMessage?.messageFields || [],
                columnOptions: columnViewOptions,
                tableName: 'responseTargetTable',
              }}
              edges={responseEdges}
              nodeConnectedList={responseNodeConnectedList}
              edgeActions={responseActions}
              reverse
              levelFieldName={levelFieldName}
              mappingKey={mappingKey}
            />
          )}
        </Stack>

        <Stack
          gap={4}
          paddingTop={4}
          alignSelf="flex-end"
        >
          <Button
            variant="text"
            color="secondary"
            onClick={() => {
              requestActions.resetEdges();
              responseActions.resetEdges();
              modalRef.current?.hide();
              handleClose?.();
            }}
          >
            취소
          </Button>
          <Button onClick={onConfirm}>적용하기</Button>
        </Stack>
      </Stack>
    </FormModal>
  );
};

export default MessageMapping;
