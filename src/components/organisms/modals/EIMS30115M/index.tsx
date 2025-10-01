import { useEffect, useState } from 'react';

import { Box, Button, Chip, Collapse, Stack, Tab, Tabs, Typography } from '@mui/material';

import Detail from '@/components/organisms/modals/EIMS30115M/components/Detail';
import { ETabName, mappingTabProps } from '@/components/organisms/modals/EIMS30115M/constants';
import { TErrorDetailProps } from '@/components/organisms/modals/EIMS30115M/type';
import FormModal from '@/components/organisms/modals/FormModal';

const ErrorDetailModal = ({ handleClose, modalRef, currentTab = ETabName.error, data }: TErrorDetailProps) => {
  const [tab, setTab] = useState(currentTab);
  const [open, setOpen] = useState<boolean>(false);

  const handleChangeTab = (_event: React.SyntheticEvent, newValue: number) => {
    setTab(newValue);
  };

  const onVisibleModal = (isOpen: boolean) => setOpen(isOpen);

  useEffect(() => {
    if (currentTab !== undefined) {
      setTab(currentTab);
    }
  }, [currentTab]);

  return (
    <FormModal
      open={open}
      toggleOpen={onVisibleModal}
      ref={modalRef}
      title="오류 상세"
      size="m"
      fullHeight
    >
      <Box
        display="flex"
        width="100%"
        height="100%"
        justifyContent="space-between"
        flexDirection="column"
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
              <Stack gap={2}>
                <Typography
                  variant="tabTag"
                  color={({ palette }) => (tab === ETabName.error ? palette.text.primary : palette.text.secondary)}
                >
                  Error
                </Typography>

                <Chip
                  variant="filled"
                  label={data?.errors?.length || 0}
                  color="error"
                  sx={{ paddingX: 4 }}
                />
              </Stack>
            }
            {...mappingTabProps(0, tab)}
          />
          <Tab
            label={
              <Stack gap={2}>
                <Typography
                  variant="tabTag"
                  color={({ palette }) => (tab === ETabName.warning ? palette.text.primary : palette.text.secondary)}
                >
                  Warning
                </Typography>

                <Chip
                  variant="filled"
                  label={data?.warnings?.length || 0}
                  color="warning"
                  sx={{ paddingX: 4 }}
                />
              </Stack>
            }
            {...mappingTabProps(1, tab)}
          />
        </Tabs>

        <Box
          display="flex"
          flex={1}
        >
          <Collapse
            in={tab === ETabName.error}
            hidden={tab === ETabName.warning}
            sx={{ width: '100%' }}
          >
            <Box
              maxHeight="calc(80vh - 176px)"
              overflow="auto"
            >
              {data?.errors &&
                data.errors.map(({ args, fieldName, rowIndex, message, code }, index) => (
                  <Detail
                    key={String(index) + code}
                    code={code || ''}
                    fieldName={fieldName || ''}
                    args={JSON.stringify(args || [])}
                    description={message || ''}
                    rowIndex={String(rowIndex)}
                  />
                ))}
            </Box>
          </Collapse>

          <Collapse
            in={tab === ETabName.warning}
            hidden={tab === ETabName.error}
            sx={{ width: '100%' }}
          >
            <Box
              maxHeight="calc(80vh - 176px)"
              overflow="auto"
            >
              {data?.warnings &&
                data?.warnings.map(({ args, fieldName, rowIndex, message, code }, index) => (
                  <Detail
                    key={String(index) + code}
                    code={code || ''}
                    fieldName={fieldName || ''}
                    args={JSON.stringify(args || [])}
                    description={message || ''}
                    rowIndex={String(rowIndex)}
                  />
                ))}
            </Box>
          </Collapse>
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
              handleClose?.();
            }}
          >
            닫기
          </Button>
        </Stack>
      </Box>
    </FormModal>
  );
};

export default ErrorDetailModal;
