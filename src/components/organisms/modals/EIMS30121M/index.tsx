import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import { Box, Button, Typography } from '@mui/material';

import LabelField from '@/components/atoms/label';
import ConfirmModal from '@/components/organisms/modals/ConfirmModal';
import { columnMessageVersionInquiry } from '@/components/organisms/modals/EIMS30121M/constants';
import { IMessageVersionInquiryModal } from '@/components/organisms/modals/EIMS30121M/type';
import FormModal from '@/components/organisms/modals/FormModal';
import TableView from '@/components/organisms/table/tableView';
import useTableView from '@/components/organisms/table/tableView/hooks/useTable';

import { MessageHistoryInfoDto } from '@/apis/generated/data-contracts';
import { useFindWithPageQuery, useRollback } from '@/apis/hooks/messageHistory.hooks';
import { Alert } from '@/utils/alert';
import { convertToFullDateTime } from '@/utils/helpers/date';

import { SortDirectionTypes } from '@/constants/table';
import { FormControlContainer } from '@/styled/components';
import { ControlWrapper, FormControlLabelWrapper } from '@/styled/form';
import { IDialogBaseRef, IPlainObject } from '@/types/common';
import { ITableViewColumnOption } from '@/types/tableView';

const MessageVersionInquiryModal = ({ resourceId, messageId, modalRef, onCloseModal }: IMessageVersionInquiryModal) => {
  const [open, setOpen] = useState(false);
  const confirmModalRef = useRef<IDialogBaseRef>(null);
  const navigate = useNavigate();

  const onVisibleModal = (isOpen: boolean) => setOpen(isOpen);

  const {
    dispatch: tableDispatch,
    queryParams: tableFilter,
    tableConfig,
    selectedRows: tableViewSelectedRows,
  } = useTableView<MessageHistoryInfoDto>({
    sortDefault: {
      field: 'version',
      direction: SortDirectionTypes.DESC,
    },
  });

  const { data: messageHistories, isFetching: isLoadingTable } = useFindWithPageQuery({
    queryParams: {
      ...tableFilter,
      messageResourceId: resourceId,
      pageNumber: tableFilter.pageNumber,
      pageSize: tableFilter.pageSize,
    },
    enabled: open,
  });

  const { mutate: rollBackVersion } = useRollback();

  const columnOptions: ITableViewColumnOption<IPlainObject>[] = [
    ...columnMessageVersionInquiry,
    {
      field: 'updatedAt',
      label: '등록일시',
      sortable: false,
      width: 160,
      valueRenderAs(rowData) {
        return <Typography>{convertToFullDateTime(rowData.updatedAt)}</Typography>;
      },
    },
    {
      field: 'select',
      label: '선택',
      sortable: false,
      width: 100,
      valueRenderAs(rowData) {
        return (
          <>
            {messageHistories?.content?.[0].version === rowData.version && tableFilter.pageNumber === 1 ? (
              <Box height="30px" />
            ) : (
              <Button
                variant="outlined"
                color="secondary"
                size="small"
                onClick={() => handleRollbackVersion(rowData.resourceId)}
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

  const handleRollbackVersion = (resourceId: number) => {
    confirmModalRef.current?.show(() => {
      if (resourceId) {
        rollBackVersion(resourceId, {
          onError: (err) => {
            Alert(err.message || 'Something went wrong', 'Severe');
          },
          onSuccess: () => {
            Alert('이력을 불러왔습니다.', 'Info');
            navigate(`/message/${resourceId}/edit`);
            modalRef.current?.hide();
            onCloseModal?.();
          },
        });
      }
    });
  };

  return (
    <FormModal
      open={open}
      toggleOpen={onVisibleModal}
      ref={modalRef}
      title="이력조회"
      size="m"
    >
      <FormControlContainer borderAll>
        <FormControlLabelWrapper>
          <LabelField
            label={'메시지 ID'}
            sx={{ minWidth: '160px' }}
          />
          <ControlWrapper>
            <Typography>{messageId}</Typography>
          </ControlWrapper>
        </FormControlLabelWrapper>
      </FormControlContainer>
      <Box
        display="flex"
        alignItems="center"
        paddingTop="16px"
      >
        <ErrorOutlineIcon fontSize={'small'} />
        <Typography
          variant="body1"
          paddingLeft={2}
        >
          이전 버전으로 재설정 후 배포 시 최상위 버전으로 업데이트됩니다.
        </Typography>
      </Box>
      <Box padding="10px 0px">
        <TableView<MessageHistoryInfoDto>
          primaryKey="version"
          rows={messageHistories?.content || []}
          dispatch={tableDispatch}
          tableConfig={{ ...tableConfig, totalCount: messageHistories?.totalElements || 0 }}
          columnOptions={columnOptions}
          showOrderNumber
          hasSelectRows={false}
          selectedRows={tableViewSelectedRows}
          tableName="messageVersionInquiryTable"
          isLoading={isLoadingTable}
          minHeight={480}
          showPaging
        />
      </Box>
      <Box
        display="flex"
        justifyContent="flex-end"
        gap={3}
      >
        <Button
          variant="text"
          color="secondary"
          onClick={() => {
            modalRef.current?.hide();
          }}
        >
          닫기
        </Button>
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

export default MessageVersionInquiryModal;
