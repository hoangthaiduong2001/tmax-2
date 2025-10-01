import { useRef, useState } from 'react';

import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import { Box, Button, Stack, Tab, Tabs, Typography } from '@mui/material';

import GridItem from '@/components/molecules/gridItem';
import ConfirmModal from '@/components/organisms/modals/ConfirmModal';
import CustomTabPanel from '@/components/organisms/modals/EIMS30114M/CustomTabPanel';
import { IInterfaceInquiryModal } from '@/components/organisms/modals/EIMS30114M/types';
import FormModal from '@/components/organisms/modals/FormModal';
import TableView from '@/components/organisms/table/tableView';
import useTableView from '@/components/organisms/table/tableView/hooks/useTable';

import { DeploySuccessedHistoryInfoDto, InterfaceDefinitionHistoryInfoDto } from '@/apis/generated/data-contracts';
import { useGetDeployHistoryByResourceId } from '@/apis/hooks/deploy.hooks';
import { useGetInterfaceHistoryList, useRollbackInterface } from '@/apis/hooks/interfaceHistory';
import { Alert } from '@/utils/alert';
import { convertToFullDateTime } from '@/utils/helpers/date';

import { maxModalBodyHeightWitExtra } from '@/constants/maxModalBodyHeight';
import { SortDirectionTypes } from '@/constants/table';
import { FormControlContainer } from '@/styled/components';
import theme from '@/theme';
import { IDialogBaseRef } from '@/types/common';
import { ITableViewColumnOption } from '@/types/tableView';

const InterfaceInquiryModal = ({ interfaceResourceId, interfaceId, onClose, modalRef }: IInterfaceInquiryModal) => {
  const [tab, setTab] = useState(0);
  const [open, setOpen] = useState(false);
  const confirmModalRef = useRef<IDialogBaseRef>(null);

  const onVisibleModal = (isOpen: boolean) => setOpen(isOpen);

  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    setTab(newValue);
  };

  const {
    dispatch: tableDispatch,
    queryParams: { pageNumber, pageSize, sortKey },
    tableConfig,
  } = useTableView({
    sortDefault: {
      field: '',
      direction: SortDirectionTypes.DESC,
    },
  });

  const { data: distributionHistoryData } = useGetDeployHistoryByResourceId({
    resourceId: interfaceResourceId,
    pageQuery: {
      pageNumber,
      pageSize,
      sortKey,
    },
    onError: (res) => {
      Alert(res.message || 'Something went wrong', 'Severe');
    },
    enabled: open,
  });

  const { data: interfaceHistoryData } = useGetInterfaceHistoryList({
    queryParams: {
      interfaceResourceId,
      pageNumber,
      pageSize,
      sortKey,
    },
    onError: (res) => {
      Alert(res.message || 'Something went wrong', 'Severe');
    },
    enabled: open,
  });

  const { mutate: rollbackInterface } = useRollbackInterface();

  const handleRollbackVersion = (resourceId: number) => {
    confirmModalRef.current?.show(() => {
      if (resourceId) {
        rollbackInterface(resourceId, {
          onSuccess: () => {
            onVisibleModal(false);
            Alert('이력을 불러왔습니다.', 'Info');
          },
          onError: (err) => {
            Alert(err.message || 'Something went wrong', 'Severe');
          },
        });
      }
    });
  };

  const columnOptionsDistribution: ITableViewColumnOption<DeploySuccessedHistoryInfoDto>[] = [
    {
      field: 'version',
      label: '버전',
      width: 50,
    },
    {
      field: 'interfaceLastUpdater',
      label: '최종수정자',
      width: 100,
    },
    {
      field: 'documentCreator',
      label: '상신자',
      width: 100,
    },
    {
      field: 'documentLastApprover',
      label: '결재자',
      width: 100,
    },
    {
      field: 'deployedDate',
      label: '배포일시',
      width: 150,
      valueRenderAs: (rowData) => convertToFullDateTime(rowData.deployedDate || ''),
    },
    {
      field: 'documentMessageTitle',
      label: '상신메시지',
      width: 100,
    },
  ];

  const columnOptionsVersion: ITableViewColumnOption<InterfaceDefinitionHistoryInfoDto>[] = [
    {
      field: 'version',
      label: '버전',
      width: 100,
    },
    {
      field: 'updater',
      label: '작성자',
      width: 200,
      valueRenderAs: (rowData) => rowData.updater?.name,
    },
    {
      field: 'updatedAt',
      label: '등록일시',
      valueRenderAs: (rowData) => convertToFullDateTime(rowData.updatedAt || ''),
      width: 200,
    },
    {
      field: 'action',
      label: '선택',
      width: 100,
      valueRenderAs(rowData) {
        return (
          <>
            {interfaceHistoryData?.content?.[0].version === rowData.version && pageNumber === 1 ? (
              <Box height="30px" />
            ) : (
              <Button
                variant="outlined"
                color="secondary"
                size="small"
                onClick={() => handleRollbackVersion(rowData.resourceId as number)}
                sx={{ paddingY: 0 }}
              >
                <Typography>불러오기</Typography>
              </Button>
            )}
          </>
        );
      },
    },
  ];

  return (
    <FormModal
      open={open}
      toggleOpen={onVisibleModal}
      title="이력조회"
      size="xl"
      ref={modalRef}
    >
      <Box>
        <FormControlContainer
          key="drafter"
          borderAll
        >
          <GridItem
            label="인터페이스 ID"
            content={interfaceId}
          />
        </FormControlContainer>
        <Stack
          alignItems="center"
          marginY={6}
        >
          <InfoOutlinedIcon fontSize="small" />
          <Typography marginLeft={2}>이전 버전으로 재설정 후 배포 시 최상위 버전으로 업데이트됩니다.</Typography>
        </Stack>

        <Box
          width="100%"
          maxHeight={maxModalBodyHeightWitExtra('100px')}
          overflow="auto"
        >
          <Tabs
            value={tab}
            onChange={handleChange}
            aria-label="basic tabs example"
            textColor="inherit"
            TabIndicatorProps={{
              style: {
                backgroundColor: theme.palette.border['03'],
              },
            }}
          >
            <Tab
              label="배포이력"
              id="simple-tab-0"
              aria-controls="simple-tabpanel-0"
            />
            <Tab
              label="버전이력"
              id="simple-tab-1"
              aria-controls="simple-tabpanel-1"
            />
          </Tabs>

          <CustomTabPanel
            value={tab}
            index={0}
          >
            <TableView<DeploySuccessedHistoryInfoDto>
              tableName="DistributionHistoryTable"
              primaryKey="no"
              rows={distributionHistoryData?.content || []}
              columnOptions={columnOptionsDistribution}
              dispatch={tableDispatch}
              tableConfig={{ ...tableConfig, totalCount: interfaceHistoryData?.totalElements || 0 }}
              showPaging
              showOrderNumber
              minHeight={420}
            />
          </CustomTabPanel>

          <CustomTabPanel
            value={tab}
            index={1}
          >
            <TableView<InterfaceDefinitionHistoryInfoDto>
              tableName="VersionHistoryTable"
              primaryKey="no"
              rows={interfaceHistoryData?.content || []}
              columnOptions={columnOptionsVersion}
              dispatch={tableDispatch}
              tableConfig={{ ...tableConfig, totalCount: interfaceHistoryData?.totalElements || 0 }}
              showPaging
              showOrderNumber
              minHeight={420}
            />
          </CustomTabPanel>
        </Box>

        <Stack
          marginTop={5}
          justifyContent="end"
          gap={2}
        >
          <Button
            variant="text"
            onClick={() => {
              modalRef.current?.hide();
              onClose?.();
            }}
            size="medium"
            color="secondary"
            className="modalSearchButton"
          >
            닫기
          </Button>
        </Stack>
      </Box>

      <ConfirmModal
        size="xs"
        ref={confirmModalRef}
        title="확인하다"
        submitLabel="Confirm"
      >
        정말 바꾸시겠어요?
      </ConfirmModal>
    </FormModal>
  );
};

export default InterfaceInquiryModal;
