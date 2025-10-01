import { InterfaceDefinitionInfoStateEnum } from '@/apis/generated/data-contracts';

export const interfaceProgress = {
  [InterfaceDefinitionInfoStateEnum.SAVED]: '저장완료',
  [InterfaceDefinitionInfoStateEnum.REGISTERED]: '등록완료',
  [InterfaceDefinitionInfoStateEnum.APPROVAL_IN_PROGRESS]: '결재진행중',
  [InterfaceDefinitionInfoStateEnum.APPROVAL_REJECTED]: '반려',
  [InterfaceDefinitionInfoStateEnum.DEPLOYED]: '배포완료',
  [InterfaceDefinitionInfoStateEnum.DEPLOY_ERROR]: '오류',
  [InterfaceDefinitionInfoStateEnum.DELETED]: '삭제',
};
