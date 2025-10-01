import { Box, Divider, Typography } from '@mui/material';

import CommonCollapse from '@/components/molecules/commonCollapse';
import SearchInputWithModal from '@/components/molecules/formControls/SearchInputWithModal';
import GridItem from '@/components/molecules/gridItem';
import MessageDetailView from '@/components/organisms/message/MessageDetailView';

import { MessageDetailDto } from '@/apis/generated/data-contracts';
import useDebounceTotalLength from '@/utils/hooks/useDebounceTotalLength';

import { FormContainer, FormControlContainer } from '@/styled/components';

const ChildTab = ({
  title,
  subTitle,
  data,
  code,
  name,
}: {
  title: string;
  subTitle: string;
  data?: MessageDetailDto;
  code?: string;
  name?: string;
}) => {
  const totalLength = useDebounceTotalLength(data?.messageFields || []);

  return (
    <Box>
      <Typography
        variant="contentTitle"
        marginBottom={5}
      >
        {title}
      </Typography>

      <CommonCollapse title={subTitle}>
        <FormContainer columns={2}>
          <FormControlContainer>
            <GridItem
              label="메시지 ID"
              content={data?.messageId || '-'}
            />
          </FormControlContainer>
          <FormControlContainer>
            <GridItem
              label="메시지명"
              content={data?.name || '-'}
            />
          </FormControlContainer>
          <FormControlContainer>
            <GridItem
              label="총 길이"
              content={totalLength || '-'}
            />
          </FormControlContainer>
          <FormControlContainer>
            <GridItem
              label="메시지타입"
              content={data?.type || '-'}
            />
          </FormControlContainer>
          <FormControlContainer>
            <GridItem
              label="설명"
              content={data?.comments || '-'}
            />
          </FormControlContainer>

          <FormControlContainer>
            <GridItem
              label="버전정보"
              content={data?.version || '-'}
            />
          </FormControlContainer>
        </FormContainer>

        <FormContainer
          columns={2}
          marginTop={4}
        >
          <FormControlContainer span={2}>
            <SearchInputWithModal
              label="업무 시스템 코드"
              value={code || '-'}
              description={name || '시스템 코드를 검색하면 코드가 입력됩니다.'}
              readOnly
            />
          </FormControlContainer>

          <FormControlContainer span={1}>
            <GridItem
              label="공통메시지 사용여부"
              content={data?.inUse ? String(data?.inUse) : '-'}
            />
          </FormControlContainer>

          <FormControlContainer span={1}>
            <GridItem
              label="상위메시지"
              content={data?.inUse ? String(data?.inUse) : '-'}
            />
          </FormControlContainer>
        </FormContainer>
      </CommonCollapse>

      {data?.commonMessages?.map((item) => (
        <CommonCollapse
          key={item.resourceId}
          title="공통메시지"
          subTile={item.messageId}
        >
          <MessageDetailView
            rows={item.messageFields || []}
            isShowTitle={false}
            tableName={'common-message-' + item.resourceId + item.messageId}
            isShowTableTitle={false}
          />
        </CommonCollapse>
      ))}

      {data?.parentMessages?.map((item) => (
        <CommonCollapse
          key={item.resourceId}
          title="상위메시지"
          subTile={item.messageId}
        >
          <MessageDetailView
            rows={item.messageFields || []}
            isShowTitle={false}
            tableName={'parent-message-' + item.resourceId + item.messageId}
            isShowTableTitle={false}
          />
        </CommonCollapse>
      ))}

      <Divider sx={{ marginY: 6 }} />

      {data?.messageFields && data?.messageFields.length && (
        <Box marginTop={5}>
          <Typography variant="contentTitle">소스 기본정보</Typography>
          <MessageDetailView
            rows={data?.messageFields || []}
            isShowTitle={false}
            tableName={'common-message-detail-table'}
            isShowTableTitle={false}
          />
        </Box>
      )}
    </Box>
  );
};

export default ChildTab;
