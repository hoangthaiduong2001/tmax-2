import { useEffect, useRef, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';

import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import CancelIcon from '@mui/icons-material/Cancel';
import { Box, Button, Chip, Grid, SelectChangeEvent, Stack, Typography } from '@mui/material';

import CmDropdown from '@/components/atoms/dropdown';
import CommonUploadFile from '@/components/atoms/uploadFile';
import TextFieldControlLabel from '@/components/molecules/formControls/TextFieldControlLabel';
import GridItem from '@/components/molecules/gridItem';
import ConfirmModal from '@/components/organisms/modals/ConfirmModal';
import { initApproverData, initialValues } from '@/components/organisms/modals/EIMS30110M/const';
import {
  ApprovalManageModel,
  IApprovalManageModal,
  IApprovalOptions,
} from '@/components/organisms/modals/EIMS30110M/types';
import FormModal from '@/components/organisms/modals/FormModal';

import { UserPageQueryRoleEnum } from '@/apis/generated/data-contracts';
import { useAssignDeployApprovalDocument } from '@/apis/hooks/deployApprovalDocumentManagement.hook';
import { useGetAllUser } from '@/apis/hooks/user.hooks';
import { Alert } from '@/utils/alert';
import { useAuth } from '@/utils/hooks/useAuth';

import { notificationMessages } from '@/constants/message';
import { FormContainer, FormControlContainer } from '@/styled/components';
import { IDialogBaseRef } from '@/types/common';

const resolver = classValidatorResolver(ApprovalManageModel);

const ApprovalManageModal = ({ interfaceResourceId, modalRef, onApprovalSuccess }: IApprovalManageModal) => {
  const confirmLowLevelRef = useRef<IDialogBaseRef>(null);
  const confirmWithoutLowLevelRef = useRef<IDialogBaseRef>(null);
  const [selectedApprover, setSelectedApprover] = useState<string>('');
  const [open, setOpen] = useState<boolean>(false);
  const [selectedFile, setSelectedFile] = useState<File>();
  const [approverOptions, setApproverOptions] = useState<IApprovalOptions[]>([]);
  const [data, setData] = useState(initApproverData);

  const { user } = useAuth();

  const onChangeFile = (data?: File) => {
    setSelectedFile(data);
  };

  const handleResetApprover = (idx?: number) => {
    handleRemoveData(idx || 0);
    handleRestoreApproverOptions();
    setSelectedApprover('');
  };

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, dirtyFields },
  } = useForm({
    resolver,
    defaultValues: initialValues,
  });

  const { mutate: assignDeployApprovalDocument } = useAssignDeployApprovalDocument();

  const onSubmitForm = handleSubmit((formData: ApprovalManageModel) => {
    const listApproverId = [];

    for (let i = 0; i < data.length; i++) {
      if (data[i].value) {
        const index = approverOptions.findIndex((item) => item.value === data[i].value);
        listApproverId.push(approverOptions[index]?.resourceId);
      }
    }

    assignDeployApprovalDocument(
      {
        data: {
          request: {
            interfaceResourceId,
            approverResourceIds: listApproverId,
            title: formData.title,
            content: formData.detail,
          },
          attachment: selectedFile,
        },
      },
      {
        onSuccess: () => {
          handleModalVisible(false);
          Alert(notificationMessages.createSuccess, 'Info');
          onApprovalSuccess?.();
        },
        onError: (err) => {
          Alert(err.message || 'Something went wrong', 'Severe');
        },
      }
    );
  });

  const handleModalVisible = (isOpen: boolean) => {
    reset();
    handleResetApprover();
    setOpen(isOpen);
  };

  // restore display after delete
  const handleRestoreApproverOptions = () => {
    const newApproverOptions = [...approverOptions];

    const selectedValues = [];

    for (let i = 0; i < data.length; i++) {
      if (data[i].value) {
        selectedValues.push(data[i].value);
      }
    }

    for (let i = 0; i < approverOptions.length; i++) {
      if (!selectedValues.includes(approverOptions[i].value)) {
        approverOptions[i].isHidden = false;
      }
    }

    setApproverOptions(newApproverOptions);
  };

  const handleRemoveData = (idx: number) => {
    const newData = [...data];

    for (let i = idx; i < data.length; i++) {
      newData[i].value = '';
    }
    setData(newData);
  };

  const handleDeleteApprover = (idx: number) => {
    if (data[idx + 1]?.value) {
      confirmLowLevelRef.current?.show(() => {
        handleResetApprover(idx);
      });
    } else {
      confirmWithoutLowLevelRef.current?.show(() => {
        handleResetApprover(idx);
      });
    }
  };

  // get list data approver user and setState
  const { data: approverList } = useGetAllUser({
    queryParams: {
      pageNumber: 1,
      role: UserPageQueryRoleEnum.ROLE_APPROVAL_MANAGER,
    },
    enabled: open,
  });

  useEffect(() => {
    const dataLength = approverList?.content?.length;

    if (dataLength) {
      const tempData =
        approverList?.content?.map((property) => ({
          label: property?.name,
          value: property?.name,
          resourceId: property?.resourceId as number,
          isHidden: false,
        })) || [];

      setApproverOptions(tempData);
      return;
    }

    setApproverOptions([]);
  }, [approverList?.content]);

  // handle when select approver
  useEffect(() => {
    if (!selectedApprover) return;
    const newData = [...data];
    const newApproverOptions = [...approverOptions];
    const selectedApproverOptionsIndex = approverOptions.findIndex((item) => item.value === selectedApprover);
    // hidden approver
    newApproverOptions[selectedApproverOptionsIndex].isHidden = true;
    setApproverOptions(newApproverOptions);
    // set selected approver for data
    for (let i = 0; i < data.length; i++) {
      if (!data[i].value) {
        newData[i].value = selectedApprover;
        setData(newData);
        break;
      }
    }
  }, [selectedApprover]);

  return (
    <FormModal
      open={open}
      toggleOpen={handleModalVisible}
      title="결재 상신"
      size="xxl"
      ref={modalRef}
    >
      <Grid
        container
        spacing={5}
      >
        <Grid
          item
          xs={5}
        >
          <FormContainer
            height="100%"
            columns={1}
            gridTemplateRows="auto 1fr"
          >
            <FormControlContainer key="drafter">
              <GridItem
                label="기안자"
                content={`${user?.name} ${user?.positionName ? `(${user?.positionName})` : ''}`}
                labelSx={{ minWidth: '150px' }}
                key="drafter"
              />
            </FormControlContainer>

            <FormControlContainer
              key="name"
              padding={3}
              gridTemplateRows="auto 1fr"
            >
              <CmDropdown
                value={selectedApprover}
                onChange={(e: SelectChangeEvent<unknown>) => {
                  setSelectedApprover(e.target.value as string);
                }}
                data={approverOptions}
                placeholder="결재자 선택"
                alwayShowPlaceholder
                height="500px"
                MenuProps={{ PaperProps: { sx: { maxHeight: 200 } } }}
              />

              <Stack
                direction="column"
                gap={5}
                paddingTop={5}
              >
                {data.map((item, idx) => {
                  return (
                    <Stack
                      key={item.label}
                      justifyContent="space-between"
                      alignItems="center"
                    >
                      <Box>
                        {item.label} &nbsp;
                        {item.isRequired && <Typography color="primary">*</Typography>}
                      </Box>

                      {item.value && (
                        <Chip
                          onDelete={() => {
                            handleDeleteApprover(idx);
                          }}
                          deleteIcon={<CancelIcon />}
                          label={item.value}
                          variant="filled"
                          color="default"
                        />
                      )}
                    </Stack>
                  );
                })}
              </Stack>
            </FormControlContainer>
          </FormContainer>
        </Grid>

        <Grid
          item
          xs={7}
        >
          <Box>
            <Typography variant="contentTitle">상신 내용</Typography>

            <Stack
              marginTop={5}
              direction="column"
            >
              <Typography
                marginBottom={1}
                variant="listTitle"
                color={(theme) => theme.palette.text.secondary}
              >
                제목 <Typography color="primary">*</Typography>
              </Typography>

              <Controller
                name="title"
                control={control}
                render={({ field: { onChange, value } }) => (
                  <TextFieldControlLabel
                    value={value}
                    onChange={onChange}
                    errorMessage={errors.title?.message}
                    controlSx={{ padding: 0 }}
                    placeholder="제목 작성"
                  />
                )}
              />
            </Stack>

            <Stack
              marginTop={5}
              direction="column"
            >
              <Typography
                marginBottom={1}
                variant="listTitle"
                color={(theme) => theme.palette.text.secondary}
              >
                내용 <Typography color="primary">*</Typography>
              </Typography>

              <Controller
                name="detail"
                control={control}
                render={({ field: { onChange, value } }) => (
                  <TextFieldControlLabel
                    value={value}
                    onChange={onChange}
                    placeholder="내용 작성"
                    multiline
                    rows={7}
                    errorMessage={errors.detail?.message}
                    controlSx={{ padding: 0 }}
                  />
                )}
              />
            </Stack>

            <Stack
              marginTop={5}
              direction="column"
            >
              <CommonUploadFile
                isOpen={open}
                onChangeFileSelected={onChangeFile}
                title="첨부파일"
                buttonLabel="파일 찾기"
                titleSx={(theme) => ({
                  color: theme?.palette?.text.secondary,
                })}
                selectedFile={selectedFile}
                acceptExtensions={['png', 'xls', 'xlsx']}
              />
            </Stack>
          </Box>
        </Grid>
      </Grid>

      <Stack
        marginTop={6}
        justifyContent="end"
        gap={3}
      >
        <Button
          variant="text"
          color="secondary"
          onClick={() => {
            reset();
            handleResetApprover();
            modalRef.current?.hide();
          }}
        >
          취소
        </Button>
        <Button
          onClick={onSubmitForm}
          disabled={!(dirtyFields.title && dirtyFields.detail && data[0].value)}
        >
          상신
        </Button>
      </Stack>

      <ConfirmModal
        size="xs"
        ref={confirmWithoutLowLevelRef}
        title="결재선에서  삭제하시겠습니까?"
      >
        선택된 결재자가 결재선에서 제외됩니다.
      </ConfirmModal>

      <ConfirmModal
        size="xs"
        ref={confirmLowLevelRef}
        title="결재선에서  삭제하시겠습니까?"
      >
        선택된 결재자와 그 하위 결재선까지 초기화됩니다.
      </ConfirmModal>
    </FormModal>
  );
};

export default ApprovalManageModal;
