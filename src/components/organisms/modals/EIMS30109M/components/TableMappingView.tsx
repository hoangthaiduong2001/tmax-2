import { useRef } from 'react';

import RefreshOutlinedIcon from '@mui/icons-material/RefreshOutlined';
import { Box, Button, IconButton, Slide, Stack, Typography } from '@mui/material';
import Grid2 from '@mui/material/Unstable_Grid2/Grid2';

import MappingZone from '@/components/molecules/mappingZone';
import useMappingData from '@/components/molecules/mappingZone/useMappingData';
import ConfirmModal from '@/components/organisms/modals/ConfirmModal';
import { columnViewOptions } from '@/components/organisms/modals/EIMS30109M/constants';
import { TTableMappingProps } from '@/components/organisms/modals/EIMS30109M/types';
import TableView from '@/components/organisms/table/tableView';
import useTableView from '@/components/organisms/table/tableView/hooks/useTable';

import { InformationIcon } from '@/assets/icons';
import { dataList } from '@/pages/common-message/messageDataExamples';
import { TCommonMessage } from '@/pages/common-message/types';

import { SortDirectionTypes } from '@/constants/table';
import theme from '@/theme';
import { IDialogBaseRef } from '@/types/common';

const TableMappingView = ({ value = 3, index = 3 }: TTableMappingProps) => {
  const clearEdgesConfirmModalRef = useRef<IDialogBaseRef>(null);

  const { dispatch: tableViewDispatch, tableConfig } = useTableView<TCommonMessage>({
    sortDefault: {
      field: 'physicalName',
      direction: SortDirectionTypes.ASC,
    },
  });

  const { action, state, setState } = useMappingData<TCommonMessage, TCommonMessage>({
    dataLeft: dataList,
    dataRight: dataList,
    singleMapping: true,
    mappingKey: 'physicalName',
    rtl: false,
  });

  if (value === index)
    return (
      <Slide
        in
        direction="left"
      >
        <Box component="div">
          <Stack
            gap={2}
            marginY="12px"
          >
            <InformationIcon />
            <Typography variant="base">
              수동 매핑은 마우스로 매핑할 메시지를 드래그로 연결합니다.
              <br /> 수동 매핑 삭제는 매핑된 라인 선택 후 Delete 키로 삭제합니다.
            </Typography>
          </Stack>
          <Stack bgcolor={({ palette }) => palette.layer?.['03']}>
            <Box
              display="flex"
              flex={1}
              flexDirection="column"
              padding="7px 16px"
            >
              <Typography
                color={theme.palette.text.primary}
                variant="dialogTitle"
              >
                인터페이스 소스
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
                onClick={action.onAutoMapping}
              >
                자동 매핑하기
              </Button>

              <IconButton
                onClick={() => {
                  clearEdgesConfirmModalRef?.current?.show(action.onReset);
                }}
              >
                <RefreshOutlinedIcon />
              </IconButton>
            </Box>
            <Box
              display="flex"
              flex={1}
              flexDirection="column"
              padding="7px 16px"
            >
              <Typography
                color="primary"
                variant="dialogTitle"
              >
                인터페이스 타겟
              </Typography>
            </Box>
          </Stack>
          <Grid2
            container
            minHeight={200}
            sx={{
              border: '1px solid #DFE2E6',
            }}
          >
            <Grid2 xs>
              <Box
                display="flex"
                flex={1}
                flexDirection="column"
              >
                <TableView<TCommonMessage>
                  primaryKey="node_name"
                  rows={dataList}
                  dispatch={tableViewDispatch}
                  columnOptions={columnViewOptions}
                  tableConfig={tableConfig}
                  tableName={`left-table-${index}`}
                />
              </Box>
            </Grid2>
            <MappingZone
              onConnect={action.onConnect}
              onSelectionChange={action.onSelectionChange}
              {...state}
              {...setState}
            />
            <Grid2 xs>
              <Box
                display="flex"
                flex={1}
                flexDirection="column"
              >
                <TableView<TCommonMessage>
                  primaryKey="node_name"
                  rows={dataList}
                  dispatch={tableViewDispatch}
                  columnOptions={columnViewOptions}
                  tableConfig={tableConfig}
                  tableName={`right-table-${index}`}
                />
              </Box>
            </Grid2>
          </Grid2>
          {/* </Stack> */}
          <ConfirmModal
            ref={clearEdgesConfirmModalRef}
            title=" "
          >
            <Typography>매핑 라인 전체를 초기화 하시겠습니까?</Typography>
          </ConfirmModal>
        </Box>
      </Slide>
    );
  else return <></>;
};

export default TableMappingView;
