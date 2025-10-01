import { useState } from 'react';

import { Box, Button, Chip, Stack, Typography } from '@mui/material';

import CommonCollapse from '@/components/molecules/commonCollapse';
import { TDeployDetailModalProps } from '@/components/organisms/modals/EIMS30124M/type';
import FormModal from '@/components/organisms/modals/FormModal';

import { useGetDeployError } from '@/apis/hooks/deploy.hooks';
import { Alert } from '@/utils/alert';

const DeployDetailModal = ({ resourceId, modalRef }: TDeployDetailModalProps) => {
  const [open, setOpen] = useState<boolean>(false);

  const handleModalVisible = (isOpen: boolean) => setOpen(isOpen);

  const { data = {} } = useGetDeployError({
    resourceId: resourceId,
    enabled: open && !!resourceId,
    onError: (err) => {
      Alert(err.message || 'Something went wrong', 'Severe');
    },
  });

  return (
    <FormModal
      title={
        <Stack gap={3}>
          <Typography variant="dialogTitle">배포 오류</Typography>
          <Chip
            variant="filled"
            label={data?.errors?.length || 0}
            color="error"
            sx={{ paddingX: 4 }}
          />
        </Stack>
      }
      open={open}
      toggleOpen={handleModalVisible}
      ref={modalRef}
      size="m"
      fullHeight
    >
      <Stack
        direction="column"
        height="100%"
      >
        <Box
          flex={1}
          overflow="auto"
        >
          {data?.errors?.map(({ url, message, deployServerCodeName = '' }) => (
            <CommonCollapse
              title={deployServerCodeName}
              key={deployServerCodeName + url}
            >
              <Stack
                gap={5}
                direction="column"
                flex={1}
                overflow="auto"
              >
                <Stack
                  gap={3}
                  direction="column"
                >
                  <Typography
                    variant="contestLabel"
                    color={({ palette }) => palette.text.secondary}
                    variantMapping={{ contestLabel: 'p' }}
                  >
                    URL
                  </Typography>
                  <Typography
                    color={({ palette }) => palette.text.primary}
                    variant="base"
                    variantMapping={{ base: 'p' }}
                  >
                    {url}
                  </Typography>
                </Stack>

                <Stack
                  gap={3}
                  direction="column"
                >
                  <Typography
                    variant="contestLabel"
                    color={({ palette }) => palette.text.secondary}
                    variantMapping={{ contestLabel: 'p' }}
                  >
                    Message
                  </Typography>
                  <Typography
                    color={({ palette }) => palette.text.primary}
                    variant="base"
                    variantMapping={{ base: 'p' }}
                  >
                    {message}
                  </Typography>
                </Stack>
              </Stack>
            </CommonCollapse>
          ))}
        </Box>
        <Stack
          paddingTop={6}
          justifyContent="flex-end"
        >
          <Button
            color="secondary"
            variant="text"
            onClick={() => {
              modalRef.current?.hide();
            }}
          >
            닫기
          </Button>
        </Stack>
      </Stack>
    </FormModal>
  );
};

export default DeployDetailModal;
