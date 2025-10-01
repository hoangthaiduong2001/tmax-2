import { useNavigate, useParams } from 'react-router-dom';

import { Button, Typography } from '@mui/material';

import GridItem from '@/components/molecules/gridItem';
import LastModifyInfo from '@/components/molecules/lastModifyInfo';
import PageContentWrapper from '@/components/molecules/pageContentWrapper';
import PageTitle from '@/components/molecules/pageTitle';
import Header from '@/components/organisms/header';
import TableView from '@/components/organisms/table/tableView';
import useTableView from '@/components/organisms/table/tableView/hooks/useTable';

import {
  MessageTypeDto,
  MessageTypeFieldDto,
  MessageTypeFieldInputTypeEnum,
  MessageTypeFieldTypeEnum,
} from '@/apis/generated/data-contracts';
import { useGetMessageTypeByResourceId } from '@/apis/hooks/messageType.hook';
import { EditIcon } from '@/assets/icons';
import {
  exInfoDetailFields,
  exInfoMessageDetailBreadcrumbs,
} from '@/pages/foundation-data-manage/EIMS85107P/constants';
import { convertOptionResponseToInputValue } from '@/pages/foundation-data-manage/shared/ExtendedInformation/utils';
import { paths } from '@/routes/paths';
import { Alert } from '@/utils/alert';
import { getRoute } from '@/utils/helpers/route';

import { SortDirectionTypes } from '@/constants/table';
import { FormContainer, FormControlContainer, PageActionsWrapper, StyledPageContentSection } from '@/styled/components';
import { IPlainObject } from '@/types/common';
import { ITableViewColumnOption } from '@/types/tableView';

const ExInfoMessageDetail = () => {
  const params = useParams();
  const navigate = useNavigate();

  const resourceId = Number(params.id || 0);

  const columnOptionExInfoDetai: ITableViewColumnOption<IPlainObject>[] = [
    {
      field: 'code',
      label: '확장정보 코드명',
      width: 250,
    },
    {
      field: 'name',
      label: '확장정보 표시명',
      width: 250,
    },
    {
      field: 'inputType',
      label: '입력 방식',
      width: 200,
    },
    {
      field: 'optionList',
      width: 300,
      label: '옵션',
      headerHelperMessage: '단건 입력: A, B;' + '\n' + '다건 입력: A, B; C, D;',
      valueRenderAs(rowData) {
        return (
          <>
            <Typography
              sx={{
                overflow: 'hidden',
                textOverflow: 'revert-layer',
                whiteSpace: 'nowrap',
              }}
            >
              {rowData.inputType !== MessageTypeFieldInputTypeEnum.TEXT &&
              rowData.inputType !== MessageTypeFieldInputTypeEnum.READ_ONLY
                ? convertOptionResponseToInputValue(rowData.optionList)
                : '-'}
            </Typography>
          </>
        );
      },
    },
    {
      width: 130,
      field: 'mandatory',
      label: '필수여부',
      valueRenderAs(rowData) {
        return rowData.mandatory === true ? '필수' : '선택';
      },
    },
    {
      width: 250,
      field: 'defaultValue',
      valueRenderAs(rowData) {
        return (
          <>
            {rowData.defaultValue ? (
              <Typography
                sx={{
                  overflow: 'hidden',
                }}
              >
                {rowData.defaultValue}
              </Typography>
            ) : (
              <Typography sx={{ width: '100%' }}>-</Typography>
            )}
          </>
        );
      },
    },
    {
      field: 'comments',
      width: 200,
      label: '설명',
      valueRenderAs(rowData) {
        return (
          <>
            {rowData.comments ? (
              <Typography
                sx={{
                  overflow: 'hidden',
                  textOverflow: 'revert-layer',
                  whiteSpace: 'nowrap',
                }}
              >
                {rowData.comments}
              </Typography>
            ) : (
              <Typography sx={{ width: '100%' }}>-</Typography>
            )}
          </>
        );
      },
    },
  ];

  const { dispatch: tableViewDispatch, tableConfig } = useTableView<MessageTypeDto>({
    sortDefault: {
      field: 'resourceId',
      direction: SortDirectionTypes.ASC,
    },
  });

  const { data: messageTypeDetail, isLoading: loadingTable } = useGetMessageTypeByResourceId({
    id: resourceId || 0,
    onError: (err) => {
      Alert(err.message || 'Something went wrong', 'Severe');
      navigate(paths.system.messageTypeExtendedInformation.index);
    },
  });

  const { creationDate, creator, modificationDate, updater, fields } = messageTypeDetail || {};

  const handleEdit = () => {
    if (resourceId) {
      navigate(getRoute(paths.system.messageTypeExtendedInformation.edit, { id: resourceId }));
    }
  };

  const handleDataTypeTable = (data: MessageTypeFieldDto[]) => {
    const messageProperties: MessageTypeFieldDto[] = [];
    const fieldProperties: MessageTypeFieldDto[] = [];

    if (data) {
      data.forEach((item) => {
        if (item.type === MessageTypeFieldTypeEnum.MESSAGE_PROPERTY) {
          messageProperties.push(item);
        } else if (item.type === MessageTypeFieldTypeEnum.FIELD_PROPERTY) {
          fieldProperties.push(item);
        }
      });
    }

    return {
      messageProperties,
      fieldProperties,
    };
  };

  const { messageProperties, fieldProperties } = handleDataTypeTable(fields || []);

  return (
    <>
      <Header>
        <PageTitle
          breadcrumbs={exInfoMessageDetailBreadcrumbs}
          title="메시지 타입 확장정보 상세"
        />
        <PageActionsWrapper>
          <Button
            size="large"
            variant="contained"
            color="secondary"
            startIcon={<EditIcon />}
            onClick={handleEdit}
          >
            편집하기
          </Button>
        </PageActionsWrapper>
      </Header>
      <PageContentWrapper>
        <StyledPageContentSection>
          <Typography variant="contentTitle">기본 정보</Typography>
          <FormContainer
            columns={2}
            marginTop={5}
          >
            {exInfoDetailFields.map((field) => (
              <FormControlContainer key={field.fieldName}>
                <GridItem
                  label={field.label}
                  content={messageTypeDetail?.[field.fieldName] || '-'}
                />
              </FormControlContainer>
            ))}
            <FormControlContainer sx={{ display: 'flex' }}>
              <GridItem
                label={'사용여부'}
                content={messageTypeDetail?.inUse ? '사용' : '미사용'}
              />
            </FormControlContainer>
          </FormContainer>
        </StyledPageContentSection>
        <StyledPageContentSection marginTop>
          <Typography variant="contentTitle">메시지 확장 정보</Typography>
          <TableView
            primaryKey="resourceId"
            rows={messageProperties}
            dispatch={tableViewDispatch}
            columnOptions={columnOptionExInfoDetai}
            tableConfig={tableConfig}
            tableName="ExInfoMessage"
            showOrderNumber
            isLoading={loadingTable}
          />
        </StyledPageContentSection>
        <StyledPageContentSection marginTop>
          <Typography variant="contentTitle">필드 확장 정보</Typography>
          <TableView
            primaryKey="resourceId"
            rows={fieldProperties}
            dispatch={tableViewDispatch}
            columnOptions={columnOptionExInfoDetai}
            tableConfig={tableConfig}
            tableName="ExInfoMessage"
            showOrderNumber
            isLoading={loadingTable}
          />
        </StyledPageContentSection>
        <LastModifyInfo
          creationDate={creationDate}
          creator={creator}
          modificationDate={modificationDate}
          updater={updater}
        />
      </PageContentWrapper>
    </>
  );
};

export default ExInfoMessageDetail;
