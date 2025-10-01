import { DeployApprovalStateEnum } from '@/apis/generated/data-contracts';

import theme from '@/theme';

export const approvalNameColor = {
  [DeployApprovalStateEnum.APPROVED]: theme.palette.primary.main,
  [DeployApprovalStateEnum.REJECTED]: 'black',
};

export const contentColor = {
  [DeployApprovalStateEnum.APPROVED]: theme.palette.primary.main,
  [DeployApprovalStateEnum.REJECTED]: theme.palette.red[500],
  [DeployApprovalStateEnum.PROGRESS]: theme.palette.neutralLight[300],
  [DeployApprovalStateEnum.WAITING]: theme.palette.neutralLight[300],
  [DeployApprovalStateEnum.CANCELED]: theme.palette.neutralLight[300],
  default: theme.palette.neutralLight[300],
};

export const stateLabel = {
  [DeployApprovalStateEnum.APPROVED]: '승인',
  [DeployApprovalStateEnum.REJECTED]: '반려',
  [DeployApprovalStateEnum.PROGRESS]: '대기',
  [DeployApprovalStateEnum.WAITING]: '대기',
  [DeployApprovalStateEnum.CANCELED]: '대기',
};

export const chipBackgroundColor = {
  [DeployApprovalStateEnum.APPROVED]: theme.palette.primary[50],
  [DeployApprovalStateEnum.REJECTED]: theme.palette.red[50],
};
