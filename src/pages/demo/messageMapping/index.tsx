import { useRef, useState } from 'react';

import { Button, Paper, Stack, Tab, Tabs } from '@mui/material';

import PageContentWrapper from '@/components/molecules/pageContentWrapper';
import PageTitle from '@/components/molecules/pageTitle';
import Header from '@/components/organisms/header';
import TabLabel from '@/components/organisms/modals/EIMS30109M/components/TabLabel';
import { columnViewOptions, ETabName, mappingTabProps } from '@/components/organisms/modals/EIMS30109M/constants';
import TableMapping from '@/components/organisms/table/tableMapping';
import useEdges from '@/components/organisms/table/tableMapping/hooks/useEdges';

import {
  leftTableData,
  messageMappingBreadcrumbs,
  rightTableData,
  TCommonMessageMapping,
} from '@/pages/demo/messageMapping/constant';

import { IDialogBaseRef } from '@/types/common';

const MessageMappingDemo = () => {
  // Use the same as the others modal
  const messageMappingModalRef = useRef<IDialogBaseRef>(null);

  const handleOpenModal = () => {
    messageMappingModalRef?.current?.show();
  };

  const handleConfirm = () => {
    //Handle submit here
    console.log(
      'request connect nodes :>> ',
      requestEdges.filter((edge) => !edge.isTempLine)
    );
    console.log(
      'response connect nodes :>> ',
      responseEdges.filter((edge) => !edge.isTempLine)
    );
    messageMappingModalRef?.current?.hide(); //close modal
  };

  /* Please visit /demo/tableView for more information */
  /* You can create 2 tables with at least 1 common field for use auto mapping*/

  // Use hook for get all mapping action, state
  // Please go to src//components/molecules/mappingZone/useMappingData.ts for more detail about define this hook

  const {
    edges: requestEdges,
    actions: requestActions,
    nodeConnectedList: requestNodeConnectedList,
  } = useEdges<TCommonMessageMapping>({
    sources: leftTableData,
    targets: rightTableData,
    key: 'id',
    fieldAutoMapping: 'physicalName',
  });

  const {
    edges: responseEdges,
    actions: responseActions,
    nodeConnectedList: responseNodeConnectedList,
  } = useEdges<TCommonMessageMapping>({
    sources: rightTableData,
    targets: leftTableData,
    key: 'id',
    reverse: true,
    fieldAutoMapping: 'physicalName',
  });

  const [tab, setTab] = useState(0);

  const handleChangeTab = (_event: React.SyntheticEvent, tab: ETabName) => {
    setTab(tab);
  };

  return (
    <>
      <Header>
        <PageTitle
          breadcrumbs={messageMappingBreadcrumbs}
          title="Mapping Demo Page"
        />
      </Header>
      <PageContentWrapper>
        <Paper sx={{ width: '100%', padding: '16px' }}>
          <Stack
            direction="column"
            sx={{
              overflowX: 'hidden',
            }}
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
                    isCompleted
                  />
                }
                {...mappingTabProps(0, tab)}
              />
              <Tab
                label={
                  <TabLabel
                    title="응답메시지"
                    isActive={tab === ETabName.response}
                  />
                }
                {...mappingTabProps(1, tab)}
              />
            </Tabs>
            {tab === ETabName.request && (
              <TableMapping<TCommonMessageMapping>
                sourcesConfig={{
                  primaryKey: 'id',
                  rows: leftTableData,
                  columnOptions: columnViewOptions,
                  tableName: 'requestSourceTable',
                  maxHeight: 300,
                }}
                targetsConfig={{
                  primaryKey: 'id',
                  rows: rightTableData,
                  columnOptions: columnViewOptions,
                  tableName: 'requestTargetTable',
                  maxHeight: 300,
                }}
                edges={requestEdges}
                edgeActions={requestActions}
                nodeConnectedList={requestNodeConnectedList}
              />
            )}

            {tab === ETabName.response && (
              <TableMapping<TCommonMessageMapping>
                sourcesConfig={{
                  primaryKey: 'id',
                  rows: rightTableData,
                  columnOptions: columnViewOptions,
                  tableName: 'responseSourceTable',
                  maxHeight: 300,
                }}
                targetsConfig={{
                  primaryKey: 'id',
                  rows: leftTableData,
                  columnOptions: columnViewOptions,
                  tableName: 'responseTargetTable',
                  maxHeight: 300,
                }}
                edges={responseEdges}
                edgeActions={responseActions}
                nodeConnectedList={responseNodeConnectedList}
                reverse
              />
            )}

            <Stack
              gap={4}
              marginTop="12px"
              alignSelf="flex-end"
            >
              <Button
                variant="text"
                color="secondary"
                onClick={() => {
                  //
                }}
              >
                취소
              </Button>
              <Button onClick={handleConfirm}>적용하기</Button>
            </Stack>
          </Stack>
        </Paper>
      </PageContentWrapper>
    </>
  );
};

export default MessageMappingDemo;
