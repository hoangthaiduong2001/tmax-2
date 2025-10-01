import { useEffect, useRef, useState } from 'react';

import RefreshOutlinedIcon from '@mui/icons-material/RefreshOutlined';
import { Box, Button, IconButton, Stack, Tooltip, Typography } from '@mui/material';
import Grid2 from '@mui/material/Unstable_Grid2/Grid2';

import ConfirmModal from '@/components/organisms/modals/ConfirmModal';
import TableUI from '@/components/organisms/table/tableMapping/tablePartitions/TableUI';

import { MessageFieldFieldTypeEnum } from '@/apis/generated/data-contracts';
import { useGetMessageDetailByResourceId } from '@/apis/hooks/message.hooks';

import { IDialogBaseRef, IPlainObject } from '@/types/common';
import { TMappingTablesViewProps } from '@/types/tableView';

const TableMapping = <TRowDataType extends IPlainObject>({
  sourcesConfig,
  targetsConfig,
  edgeActions: { autoMapping, resetEdges, addEdge, deleteEdge, clearEdgesLine, repaintEdges },
  edges,
  nodeConnectedList,
  reverse = false,
  leftTile = '인터페이스 소스',
  rightTile = '인터페이스 타겟',
  leftTileSx,
  rightTileSx,
  levelFieldName = 'level',
  mappingKey,
}: TMappingTablesViewProps<TRowDataType>) => {
  const clearEdgesConfirmModalRef = useRef<IDialogBaseRef>(null);

  const [leftTableData, setLeftTableData] = useState<TRowDataType[]>([]);

  const { mutate: excuteGetMessageDetail, isLoading: isLoadingGetMessageDetail } = useGetMessageDetailByResourceId();

  const leftTableConfig = reverse ? targetsConfig : sourcesConfig;
  const rightTableConfig = reverse ? sourcesConfig : targetsConfig;

  useEffect(() => {
    const initTimeout = setTimeout(() => {
      if (!edges?.length) resetEdges([]);
    }, 200);
    return () => clearTimeout(initTimeout);
  }, []);

  const handleLeftOpenIncludeCollapse = (rowIndex: number) => {
    if (
      levelFieldName &&
      MessageFieldFieldTypeEnum[leftTableData[rowIndex]?.fieldType] === MessageFieldFieldTypeEnum.INCLUDE &&
      !isLoadingGetMessageDetail
    ) {
      const currentRowLevel = +leftTableData[rowIndex]?.[levelFieldName];
      const nextRowLevel = +leftTableData[rowIndex + 1]?.[levelFieldName];

      if (
        (!nextRowLevel || (nextRowLevel && nextRowLevel <= currentRowLevel)) &&
        leftTableData[rowIndex]?.include &&
        leftTableData[rowIndex]?.include?.resourceId
      ) {
        const currentRowLevel = leftTableData[rowIndex]?.[levelFieldName];

        excuteGetMessageDetail(leftTableData[rowIndex]?.include?.resourceId, {
          onSuccess: (data) => {
            const newData = (data?.messageFields || [])?.map((item) => ({
              ...item,
              level: currentRowLevel + Number(item?.level || 1),
              isReadOnly: true,
            }));
            if (newData.length) {
              setLeftTableData((prev) => {
                const temp = [...prev];
                temp.splice(Number(rowIndex) + 1, 0, ...(newData as unknown as TRowDataType[]));
                return temp;
              });
            }
          },
        });
      }
    }
  };

  useEffect(() => {
    setLeftTableData([...leftTableConfig.rows]);
  }, [leftTableConfig.rows]);

  const [rightTableData, setRightTableData] = useState<TRowDataType[]>([]);

  const handleRightOpenIncludeCollapse = (rowIndex: number) => {
    if (
      levelFieldName &&
      MessageFieldFieldTypeEnum[rightTableData[rowIndex]?.fieldType] === MessageFieldFieldTypeEnum.INCLUDE &&
      !isLoadingGetMessageDetail
    ) {
      const currentRowLevel = +rightTableData[rowIndex]?.[levelFieldName];
      const nextRowLevel = +rightTableData[rowIndex + 1]?.[levelFieldName];

      if (
        (!nextRowLevel || (nextRowLevel && nextRowLevel <= currentRowLevel)) &&
        rightTableData[rowIndex]?.include &&
        rightTableData[rowIndex]?.include?.resourceId
      ) {
        const currentRowLevel = rightTableData[rowIndex]?.[levelFieldName];

        excuteGetMessageDetail(rightTableData[rowIndex]?.include?.resourceId, {
          onSuccess: (data) => {
            const newData = (data?.messageFields || [])?.map((item) => ({
              ...item,
              level: currentRowLevel + Number(item?.level || 1),
              isReadOnly: true,
            }));
            if (newData.length) {
              setRightTableData((prev) => {
                const temp = [...prev];
                temp.splice(Number(rowIndex) + 1, 0, ...(newData as unknown as TRowDataType[]));
                return temp;
              });
            }
          },
        });
      }
    }
  };

  useEffect(() => {
    setRightTableData([...rightTableConfig.rows]);
  }, [rightTableConfig.rows]);

  return (
    <>
      <Stack
        bgcolor={({ palette }) => palette.layer?.['03']}
        id="TBMappingMess"
      >
        <Box
          display="flex"
          flex={1}
          flexDirection="column"
          padding="7px 16px"
        >
          <Typography
            variant="dialogTitle"
            sx={{
              color: (theme) => (reverse ? theme.palette.text.brandPrimary : theme.palette.text.primary),
              ...leftTileSx,
            }}
          >
            {leftTile}
          </Typography>
        </Box>
        <Box
          width="208px"
          gap="15px"
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <Button
            color="primary"
            variant="contained"
            // onClick={autoMapping} //TO-DO fix base on new requirement
          >
            자동 매핑하기
          </Button>
          <Tooltip
            title="초기화"
            disableFocusListener
            disableInteractive
            disableTouchListener
          >
            <IconButton
              onClick={() => {
                clearEdgesConfirmModalRef?.current?.show(() => resetEdges?.([])); //use Action form useMappingData hook
              }}
            >
              <RefreshOutlinedIcon />
            </IconButton>
          </Tooltip>
        </Box>
        <Box
          display="flex"
          flex={1}
          flexDirection="column"
          padding="7px 16px"
        >
          <Typography
            variant="dialogTitle"
            sx={{
              color: (theme) => (reverse ? theme.palette.text.primary : theme.palette.text.brandPrimary),
              ...rightTileSx,
            }}
          >
            {rightTile}
          </Typography>
        </Box>
      </Stack>
      <Grid2
        container
        gap="154px"
        flex={1}
        position="relative"
        sx={{
          border: '1px solid #DFE2E6',
        }}
        id="mappingViewWrapper"
        overflow="auto"
      >
        <Grid2
          direction="column"
          flex={1}
          xs
          height="100%"
          minHeight="200px"
        >
          <TableUI<TRowDataType>
            columnOptions={leftTableConfig.columnOptions}
            rows={leftTableData}
            isLoading={leftTableConfig.isLoading}
            primaryKey={leftTableConfig.primaryKey}
            showOrderNumber={leftTableConfig.showOrderNumber}
            tableName={leftTableConfig.tableName}
            maxHeight={leftTableConfig.maxHeight}
            isLeftTable
            isTarget={reverse}
            addEdge={addEdge}
            deleteEdge={deleteEdge}
            nodeConnectedList={nodeConnectedList}
            edges={edges || []}
            levelFieldName={levelFieldName}
            rootLevel={1}
            mappingKey={mappingKey}
            handleOpenIncludeCollapse={handleLeftOpenIncludeCollapse}
            clearEdgesLine={clearEdgesLine}
            repaintEdges={repaintEdges}
          />
        </Grid2>
        <Grid2
          direction="column"
          flex={1}
          xs
          height="100%"
          minHeight="200px"
        >
          <TableUI<TRowDataType>
            columnOptions={rightTableConfig.columnOptions}
            rows={rightTableData}
            isLoading={rightTableConfig.isLoading}
            primaryKey={rightTableConfig.primaryKey}
            showOrderNumber={rightTableConfig.showOrderNumber}
            tableName={rightTableConfig.tableName}
            maxHeight={rightTableConfig.maxHeight}
            addEdge={addEdge}
            deleteEdge={deleteEdge}
            nodeConnectedList={nodeConnectedList}
            edges={edges || []}
            isTarget={!reverse}
            levelFieldName={levelFieldName}
            rootLevel={1}
            mappingKey={mappingKey}
            handleOpenIncludeCollapse={handleRightOpenIncludeCollapse}
            clearEdgesLine={clearEdgesLine}
            repaintEdges={repaintEdges}
          />
        </Grid2>
      </Grid2>
      <ConfirmModal
        ref={clearEdgesConfirmModalRef}
        title="초기화 하시겠습니까?"
      >
        <Typography>최종적으로 저장된 상태값으로 초기화 합니다.</Typography>
      </ConfirmModal>
    </>
  );
};

export default TableMapping;
