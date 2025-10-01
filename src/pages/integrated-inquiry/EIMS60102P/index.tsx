import { useMemo, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import { HistoryToggleOffOutlined, PreviewOutlined } from '@mui/icons-material';
import { Button, Stack, Typography } from '@mui/material';

import CommonCollapse from '@/components/molecules/commonCollapse';
import PageContentWrapper from '@/components/molecules/pageContentWrapper';
import PageTitle from '@/components/molecules/pageTitle';
import DetailResponseModule from '@/components/organisms/detailResponseModule';
import Header from '@/components/organisms/header';
import MessageDetailView from '@/components/organisms/message/MessageDetailView';
import MessageReviewModal from '@/components/organisms/modals/EIMS30108M';
import ApprovalManageModal from '@/components/organisms/modals/EIMS30110M';
import InterfaceInquiryModal from '@/components/organisms/modals/EIMS30114M';
import ApprovalInquiryAuthorization from '@/components/organisms/modals/EIMS30116M';
import ApprovalInquiry from '@/components/organisms/modals/EIMS30117M';
import ApprovalInquiryRejected from '@/components/organisms/modals/EIMS30118M';

import {
  GetInterfaceDefinitionByResourceIdDataDto,
  InterfaceDefinitionDetailStateEnum,
  UserRoleEnum,
} from '@/apis/generated/data-contracts';
import { useGetInterfaceByResourceId, useGetValidateInterfaceByResourceId } from '@/apis/hooks/interface.hooks';
import { ApprovalDelegationIcon, ApprovalIcon, EditIcon, PendingIcon } from '@/assets/icons';
import BasicInformation from '@/pages/integrated-inquiry/EIMS60102P/components/BasicInformation';
import SourceTarget from '@/pages/integrated-inquiry/EIMS60102P/components/SourceTarget';
import { interfaceDetailBreadcrumbs } from '@/pages/integrated-inquiry/EIMS60102P/const';
import { InterfaceIdCode, InterfaceIdDivider } from '@/pages/integrated-inquiry/EIMS60102P/styled';
import { IInterfaceDetail } from '@/pages/integrated-inquiry/EIMS60102P/types';
import { StyledTypography } from '@/pages/interface/EIMS50100P/styled';
import { formatInterfaceId } from '@/pages/interface/EIMS50100P/utils';
import { paths } from '@/routes/paths';
import { Alert } from '@/utils/alert';
import { useAuth } from '@/utils/hooks/useAuth';

import { PageActionsWrapper, StyledPageContentSection } from '@/styled/components';
import { IDialogBaseRef } from '@/types/common';

const InterfaceDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { user } = useAuth();

  const messageReviewModalRef = useRef<IDialogBaseRef>(null); // 30108M
  const approvalManageModalRef = useRef<IDialogBaseRef>(null); // 30110M
  const interfaceInquiryModalRef = useRef<IDialogBaseRef>(null); // 30114M
  const approvalInquiryAuthorizationModalRef = useRef<IDialogBaseRef>(null); // 30116M
  const approvalInquiryModalRef = useRef<IDialogBaseRef>(null); // 30117M
  const approvalInquiryRejectedModalRef = useRef<IDialogBaseRef>(null); // 30118M

  const { data: interfaceDetail, refetch: refetchInterfaceByResourceId } = useGetInterfaceByResourceId({
    resourceId: Number(id),
    onError: () => {
      Alert(`Not Found Data With Resource ID: ${id}`, 'Warning');

      navigate(paths.interface.index, {
        replace: true,
      });
    },
  });

  const { data: validateData } = useGetValidateInterfaceByResourceId({
    resourceId: id,
    onError: (res) => {
      Alert(res.message || 'Something went wrong when validation', 'Severe');
    },
  });

  const {
    resourceId,
    state,
    channelCode,
    channelCodeName,
    serialNumber,
    version,
    interfaceId,
    comments,
    interfaceTypeName,
    handlingTypeName,
    responseTypeName,
    targetSystem,
    sourceSystem,
    propertyList,
    header,
    creator,
    interfaceType,
    handlingType,
    responseType,
  } = (interfaceDetail || {}) as GetInterfaceDefinitionByResourceIdDataDto;

  const ExtendedProperties = useMemo(() => {
    return propertyList?.map((item) => ({
      label: item.label as string,
      value: item.value as string,
    }));
  }, [propertyList]);

  const fullData: IInterfaceDetail = {
    state,
    channelCode: channelCodeName,
    serialNumber,
    version,
    interfaceId,
    comments,
    basicInfo: {
      interfaceType: interfaceTypeName,
      handlingType: handlingTypeName,
      responseType: responseTypeName,
    },
    ExtendedProperties,
    CommonHeaderMessage: header?.messageFields,
    targetSystem,
    sourceSystem,
  };

  const renderDistributeButton = ({ disabled = false }: { disabled?: boolean }) => (
    <Button
      variant="contained"
      startIcon={<ApprovalDelegationIcon />}
      size="large"
      disabled={disabled}
      onClick={() => approvalManageModalRef.current?.show()}
    >
      배포하기
    </Button>
  );

  const showApprovalInquiryModal = () => {
    if (state === InterfaceDefinitionDetailStateEnum.APPROVAL_IN_PROGRESS) {
      return (
        <Button
          variant="contained"
          startIcon={<PendingIcon />}
          size="large"
          onClick={() => {
            if (user?.role === UserRoleEnum.ROLE_APPROVAL_MANAGER) {
              approvalInquiryAuthorizationModalRef.current?.show(); // 30116
              return;
            }

            approvalInquiryModalRef.current?.show(); // 30117
          }}
        >
          결재진행중
        </Button>
      );
    }

    if (state === InterfaceDefinitionDetailStateEnum.APPROVAL_REJECTED) {
      return (
        <Button
          variant="contained"
          startIcon={<PendingIcon />}
          size="large"
          onClick={() => {
            if (user?.role === UserRoleEnum.ROLE_ADMIN || user?.name === creator?.name) {
              approvalInquiryRejectedModalRef.current?.show(); // 30118
              return;
            }

            approvalInquiryModalRef.current?.show(); // 30117
          }}
        >
          결재진행중
        </Button>
      );
    }

    if (state === InterfaceDefinitionDetailStateEnum.DEPLOY_ERROR) {
      return (
        <Button
          variant="contained"
          startIcon={<ApprovalDelegationIcon />}
          size="large"
          onClick={() => {
            if (user?.role === UserRoleEnum.ROLE_ADMIN || user?.name === creator?.name) {
              approvalInquiryRejectedModalRef.current?.show(); // 30118
              return;
            }

            approvalInquiryModalRef.current?.show(); // 30117
          }}
        >
          결재진행중
        </Button>
      );
    }
  };

  const renderReviewButton = ({ disabled = false }: { disabled?: boolean }) => (
    <Button
      variant="contained"
      startIcon={<PreviewOutlined />}
      size="large"
      color="secondary"
      disabled={disabled}
      onClick={() => {
        messageReviewModalRef.current?.show();
      }}
    >
      리뷰보기
    </Button>
  );

  const renderHistoryCheckButton = ({ disabled = false }: { disabled?: boolean }) => (
    <Button
      variant="contained"
      startIcon={<HistoryToggleOffOutlined />}
      size="large"
      color="secondary"
      disabled={disabled}
      onClick={() => {
        interfaceInquiryModalRef.current?.show();
      }}
    >
      이력조회
    </Button>
  );

  const renderEditButton = ({ disabled = false }: { disabled?: boolean }) => (
    <Button
      variant="contained"
      startIcon={<EditIcon />}
      size="large"
      color="secondary"
      disabled={disabled}
      onClick={() => navigate(paths.integratedInquiry.interfaceEdit.replace(':id', `${id}`))}
    >
      편집하기
    </Button>
  );

  const renderApprovalDetailButton = ({ disabled = false }: { disabled?: boolean }) => (
    <Button
      variant="contained"
      startIcon={<ApprovalIcon />}
      size="large"
      color="secondary"
      disabled={disabled}
      onClick={() => approvalInquiryModalRef.current?.show()}
    >
      편집하기
    </Button>
  );

  const renderTopButton = (state?: InterfaceDefinitionDetailStateEnum) => {
    if (
      user?.role === UserRoleEnum.ROLE_APPROVAL_MANAGER &&
      state === InterfaceDefinitionDetailStateEnum.APPROVAL_IN_PROGRESS
    ) {
      return (
        <>
          {renderReviewButton({})}
          <Button
            variant="contained"
            startIcon={<ApprovalIcon />}
            size="large"
            onClick={() => approvalInquiryAuthorizationModalRef.current?.show()}
          >
            결재승인
          </Button>
        </>
      );
    }

    if (
      state &&
      [InterfaceDefinitionDetailStateEnum.REGISTERED, InterfaceDefinitionDetailStateEnum.SAVED].includes(state)
    ) {
      return (
        <>
          {renderDistributeButton({ disabled: state === InterfaceDefinitionDetailStateEnum.SAVED })}
          {renderReviewButton({})}
          {renderHistoryCheckButton({})}
          {renderEditButton({})}
        </>
      );
    }

    if (
      state &&
      [
        InterfaceDefinitionDetailStateEnum.APPROVAL_IN_PROGRESS,
        InterfaceDefinitionDetailStateEnum.APPROVAL_REJECTED,
        InterfaceDefinitionDetailStateEnum.DEPLOY_ERROR,
      ].includes(state)
    ) {
      return (
        <>
          {showApprovalInquiryModal()}
          {renderReviewButton({})}
          {renderHistoryCheckButton({ disabled: true })}
          {renderEditButton({ disabled: true })}
        </>
      );
    }

    if (InterfaceDefinitionDetailStateEnum.DEPLOYED === state) {
      return (
        <>
          {renderApprovalDetailButton({ disabled: true })}
          {renderReviewButton({})}
          {renderHistoryCheckButton({})}
          {renderEditButton({})}
        </>
      );
    }

    return (
      <>
        {renderApprovalDetailButton({ disabled: true })}
        {renderReviewButton({ disabled: true })}
        {renderHistoryCheckButton({ disabled: true })}
        {renderEditButton({ disabled: true })}
      </>
    );
  };

  const interfaceIdChar = formatInterfaceId(
    channelCode,
    sourceSystem?.code,
    interfaceType,
    targetSystem?.code,
    handlingType,
    responseType,
    serialNumber
  );

  return (
    <>
      <Header>
        <PageTitle
          breadcrumbs={interfaceDetailBreadcrumbs}
          title="인터페이스 상세"
        />
        <PageActionsWrapper>{renderTopButton(state)}</PageActionsWrapper>
      </Header>

      <PageContentWrapper>
        <StyledPageContentSection>
          <Stack>
            <Typography variant="contentTitle">인터페이스ID</Typography>
            {!!id && <DetailResponseModule errorData={validateData} />}
          </Stack>
          <Stack
            columnGap={2}
            justifyContent="center"
            alignItems="center"
            marginTop={4}
            marginBottom={5}
          >
            {interfaceIdChar.map((char, id) =>
              char === '-' ? (
                <InterfaceIdDivider key={id}>
                  <StyledTypography>-</StyledTypography>
                </InterfaceIdDivider>
              ) : (
                <InterfaceIdCode key={id}>
                  <StyledTypography>{char}</StyledTypography>
                </InterfaceIdCode>
              )
            )}
          </Stack>

          <BasicInformation data={fullData} />
        </StyledPageContentSection>

        <StyledPageContentSection marginTop>
          <CommonCollapse title="공통헤더메시지">
            <MessageDetailView
              rows={fullData.CommonHeaderMessage || []}
              isShowTitle={false}
              tableName={'common-message-detail-table'}
              isShowTableTitle={false}
            />
          </CommonCollapse>
        </StyledPageContentSection>

        <SourceTarget data={fullData} />
      </PageContentWrapper>

      {!!interfaceDetail && (
        <MessageReviewModal
          modalRef={messageReviewModalRef}
          messageData={interfaceDetail}
        />
      )}

      {/* 30110 */}
      <ApprovalManageModal
        interfaceResourceId={Number(id)}
        modalRef={approvalManageModalRef}
        onApprovalSuccess={() => {
          refetchInterfaceByResourceId();
        }}
      />

      {/* 30114 */}
      <InterfaceInquiryModal
        interfaceResourceId={Number(id)}
        interfaceId={interfaceId}
        modalRef={interfaceInquiryModalRef}
      />

      {/* 30116 */}
      <ApprovalInquiryAuthorization
        modalRef={approvalInquiryAuthorizationModalRef}
        interfaceResourceId={resourceId}
        onApprovalSuccess={() => {
          refetchInterfaceByResourceId();
        }}
        onRejectSuccess={() => {
          refetchInterfaceByResourceId();
        }}
      />

      {/* 30117 */}
      <ApprovalInquiry
        modalRef={approvalInquiryModalRef}
        resourceId={resourceId}
      />

      {/* 30118 */}
      <ApprovalInquiryRejected
        modalRef={approvalInquiryRejectedModalRef}
        interfaceResourceId={resourceId}
        onReAssignSuccess={() => {
          refetchInterfaceByResourceId();
        }}
      />
    </>
  );
};

export default InterfaceDetail;
