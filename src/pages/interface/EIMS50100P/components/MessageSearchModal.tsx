import { Box, Button, Stack, Typography } from '@mui/material';

import LabelField from '@/components/atoms/label';
import MessageSearchForm from '@/components/organisms/modals/EIMS30103M/MessageSearchForm';

import { FormContainer, FormControlContainer } from '@/styled/components';

const MessageSearchModal = () => {
  return (
    <Box>
      <FormContainer columns={1}>
        <FormControlContainer maxHeight="46px">
          <Stack>
            <LabelField
              label={
                <Box>
                  <Typography>
                    업무시스템 <br />
                    코드/코드명
                  </Typography>
                </Box>
              }
              sx={{
                minWidth: '120px',
              }}
            />
            <Box
              component="p"
              sx={{ paddingX: '8px' }}
            >
              NEXT22331 / NEXT-코어뱅킹
            </Box>
          </Stack>
        </FormControlContainer>
        <FormControlContainer>
          <Stack alignContent="stretch">
            <LabelField
              label="메시지 타입"
              sx={{ minWidth: '120px' }}
            />
            <Box
              component="p"
              sx={{ paddingX: '8px' }}
            >
              JSON
            </Box>
          </Stack>
        </FormControlContainer>
        <MessageSearchForm />
      </FormContainer>
      <Stack
        sx={{ marginTop: '12px' }}
        justifyContent="flex-end"
        gap={3}
      >
        <Button
          variant="text"
          color="secondary"
        >
          취소
        </Button>
        <Button onClick={() => console.log('hello')}>적용하기</Button>
      </Stack>
    </Box>
  );
};

export default MessageSearchModal;
