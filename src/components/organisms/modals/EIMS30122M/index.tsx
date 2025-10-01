import { RefObject, useState } from 'react';

import { Box, Button, Stack } from '@mui/material';

import CollapseDetail from '@/components/organisms/modals/EIMS30122M/components/CollapseDetail';
import FormModal from '@/components/organisms/modals/FormModal';

import { useGetMessageImpact } from '@/apis/hooks/message.hooks';

import { IDialogBaseRef } from '@/types/common';

const ImpactDetailModal = ({
  handleCancel,
  resourceId,
  modalRef,
}: {
  handleCancel?: () => void;
  resourceId: number;
  modalRef: RefObject<IDialogBaseRef>;
}) => {
  const [open, setOpen] = useState(false);

  const onVisibleModal = (isOpen: boolean) => setOpen(isOpen);

  const { data } = useGetMessageImpact({
    resourceId: resourceId,
    enabled: !!resourceId && open,
  });

  return (
    <FormModal
      open={open}
      toggleOpen={onVisibleModal}
      ref={modalRef}
      title="영향도 검사 결과"
      size="m"
    >
      <Box
        display="flex"
        width="100%"
        height="100%"
        justifyContent="space-between"
        flexDirection="column"
      >
        <Box
          display="flex"
          flex={1}
        >
          <Box
            overflow="auto"
            padding={2}
          >
            {data &&
              data.map(({ resourceId, id, name, resourceType, detailType }, index) => (
                <CollapseDetail
                  key={String(index) + resourceId}
                  resourceId={resourceId}
                  id={id}
                  name={name}
                  resourceType={resourceType}
                  detailType={detailType}
                />
              ))}
          </Box>
        </Box>
      </Box>
      <Stack
        paddingTop={6}
        justifyContent="flex-end"
      >
        <Button
          color="secondary"
          variant="text"
          onClick={() => {
            modalRef?.current?.hide();
            handleCancel?.();
          }}
        >
          닫기
        </Button>
      </Stack>
    </FormModal>
  );
};

export default ImpactDetailModal;
