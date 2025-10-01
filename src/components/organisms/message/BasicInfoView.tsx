import { useParams } from 'react-router-dom';

import { Box, Stack, Typography } from '@mui/material';
import { isArray } from 'class-validator';

import LabelField from '@/components/atoms/label';
import GridItem from '@/components/molecules/gridItem';
import DetailResponseModule from '@/components/organisms/detailResponseModule';
import { basicInfoThirdBlock } from '@/components/organisms/message/constants';

import { MessageDetailDto } from '@/apis/generated/data-contracts';
import { useGetValidateMessageByResourceId } from '@/apis/hooks/message.hooks';
import { Alert } from '@/utils/alert';

import { basicInfoViewType, booleanStringOptions } from '@/constants/common';
import { FormContainer, FormControlContainer, StyledPageContentSection } from '@/styled/components';
import { ControlWrapper, FormControlLabelWrapper } from '@/styled/form';
import theme from '@/theme';
import { IOption } from '@/types/common';

const BasicInfoView = ({
  data,
  // Due to different label between Message and Common Message
  // We need to using fields label outside
  firstBlockFields,
  type,
}: {
  data: MessageDetailDto;
  firstBlockFields: IOption<string>[];
  type: basicInfoViewType;
}) => {
  const { properties = [] } = data;
  const { id: resourceId } = useParams();

  const { data: validateData } = useGetValidateMessageByResourceId({
    resourceId,
    onError: (res) => {
      Alert(res.message || 'Something went wrong', 'Severe');
    },
  });

  const renderBusinessSystemCode = () => {
    return data?.businessSystemCode ? (
      <Stack
        alignItems="center"
        gap={3}
        paddingX={3}
      >
        <Stack
          border={({ palette }) => `1px solid ${palette.neutralLight[100]}`}
          borderRadius={1}
          paddingX={3}
          paddingY={2}
          alignItems="center"
          minWidth="160px"
        >
          {data?.businessSystemCode}
        </Stack>
        <Box>
          <Typography sx={{ marginLeft: 4, marginTop: 2, color: theme.palette.neutralLight[400] }}>
            {data?.businessSystemCodeFullName}
          </Typography>
        </Box>
      </Stack>
    ) : (
      '-'
    );
  };
  return (
    <StyledPageContentSection>
      <Stack>
        <Typography variant="contentTitle">기본 정보</Typography>
        <DetailResponseModule
          isAlwaysDisplay
          errorData={validateData}
        />
      </Stack>

      <FormContainer
        columns={2}
        marginTop={5}
      >
        {firstBlockFields.map((field) => {
          let content = data?.[field.value];

          if (field.value === 'inUse') {
            content = content ? booleanStringOptions[0].label : booleanStringOptions[1].label;
          }

          if (field.value === 'length') {
            content = data?.messageFields?.reduce((previousValue, currentValue) => {
              return (previousValue = previousValue + Number(currentValue.length));
            }, 0);
          }

          return (
            <FormControlContainer key={field.value}>
              <GridItem
                label={field.label}
                content={content || '-'}
              />
            </FormControlContainer>
          );
        })}
      </FormContainer>

      <FormContainer
        columns={2}
        marginTop={5}
      >
        <FormControlContainer span={2}>
          <FormControlLabelWrapper>
            <LabelField label={'메시지 타입'} />
            <ControlWrapper>
              <Typography>{data?.formats || '-'}</Typography>
            </ControlWrapper>
          </FormControlLabelWrapper>
        </FormControlContainer>

        {properties.map((field, idx) => (
          <FormControlContainer
            span={idx === properties.length - 1 && properties.length % 2 !== 0 ? 2 : 1}
            key={field.key}
          >
            <GridItem
              label={field.label}
              content={field.value || '-'}
            />
          </FormControlContainer>
        ))}
      </FormContainer>

      <FormContainer
        columns={2}
        marginTop={5}
      >
        {basicInfoThirdBlock.map((field) => {
          let content = data?.[field.value];

          if (['commonMessages', 'parentMessages'].includes(field.value)) {
            if (type === basicInfoViewType.CommonMessage) {
              return null;
            }
            content =
              isArray(content) && content.length ? booleanStringOptions[0].label : booleanStringOptions[1].label;
          }

          return (
            <FormControlContainer
              key={field.value}
              span={field.value === 'businessSystemCode' ? 2 : 1}
            >
              <GridItem
                label={field.label}
                content={field.value === 'businessSystemCode' ? renderBusinessSystemCode() : content || '-'}
              />
            </FormControlContainer>
          );
        })}
      </FormContainer>
    </StyledPageContentSection>
  );
};

export default BasicInfoView;
