import { Paper, Typography } from '@mui/material';

import GridItem from '@/components/molecules/gridItem';

import { UserSimpleDto } from '@/apis/generated/data-contracts';
import { convertToFullDateTime } from '@/utils/helpers/date';

import { FormContainer, FormControlContainer } from '@/styled/components';

const LastModifyInfo = ({
  modificationDate,
  updater,
  creationDate,
  creator,
}: {
  modificationDate?: string;
  updater?: UserSimpleDto;
  creationDate?: string;
  creator?: UserSimpleDto;
}) => {
  return (
    <Paper
      sx={{
        padding: (theme) => theme.spacing(5),
        marginTop: (theme) => theme.spacing(5),
      }}
    >
      <Typography variant="contentTitle">최종 수정 정보</Typography>

      <FormContainer sx={{ marginTop: (theme) => theme.spacing(5) }}>
        <FormControlContainer>
          <GridItem
            label="수정일시"
            content={modificationDate ? convertToFullDateTime(modificationDate) : '-'}
          />
        </FormControlContainer>
        <FormControlContainer>
          <GridItem
            label="담당자"
            content={updater ? `${updater.id} (${updater.name})` : '-'}
          />
        </FormControlContainer>
        <FormControlContainer>
          <GridItem
            label="등록일시"
            content={creationDate ? convertToFullDateTime(creationDate) : '-'}
          />
        </FormControlContainer>
        <FormControlContainer>
          <GridItem
            label="담당자"
            content={creator ? `${creator.id} (${creator.name})` : '-'}
          />
        </FormControlContainer>
      </FormContainer>
    </Paper>
  );
};

export default LastModifyInfo;
