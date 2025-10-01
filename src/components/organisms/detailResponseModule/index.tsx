import { useRef, useState } from 'react';

import { Chip, Stack, Typography } from '@mui/material';

import ErrorDetailModal from '@/components/organisms/modals/EIMS30115M';
import { ETabName } from '@/components/organisms/modals/EIMS30115M/constants';

import { ValidationResponseDto } from '@/apis/generated/data-contracts';

import theme from '@/theme';
import { IDialogBaseRef } from '@/types/common';

const DetailResponseModule = ({
  errorData,
  isAlwaysDisplay = true,
}: {
  errorData?: ValidationResponseDto;
  isAlwaysDisplay?: boolean;
}) => {
  const [currentTab, setCurrentTab] = useState(ETabName.error);

  const detailModalRef = useRef<IDialogBaseRef>(null);

  const onClickShowErrorMessageDetail = () => {
    detailModalRef.current?.show();
    setCurrentTab(ETabName.error);
  };

  const onClickShowWarningMessageDetail = () => {
    detailModalRef.current?.show();
    setCurrentTab(ETabName.warning);
  };

  return (
    (isAlwaysDisplay || !!errorData) && (
      <>
        <Stack
          gap={3}
          marginLeft={4}
        >
          <Chip
            sx={{
              backgroundColor: theme.palette.red[50],
              borderColor: 'transparent',
              padding: '2px 12px',
            }}
            color="default"
            label={
              <Typography variant="listTitle">
                Error&nbsp;
                <Typography color={theme.palette.red[600]}>{errorData?.errors?.length || 0}</Typography>
              </Typography>
            }
            onClick={onClickShowErrorMessageDetail}
          />

          <Chip
            sx={{
              backgroundColor: theme.palette.yellow[50],
              borderColor: 'transparent',
              padding: '2px 12px',
            }}
            color="default"
            label={
              <Typography variant="listTitle">
                Warning&nbsp;
                <Typography color={theme.palette.orange[500]}>{errorData?.warnings?.length || 0}</Typography>
              </Typography>
            }
            onClick={onClickShowWarningMessageDetail}
          />
        </Stack>

        <ErrorDetailModal
          modalRef={detailModalRef}
          data={errorData}
          currentTab={currentTab}
        />
      </>
    )
  );
};

export default DetailResponseModule;
