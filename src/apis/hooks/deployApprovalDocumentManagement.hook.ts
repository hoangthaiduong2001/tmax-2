import { useMutation, UseMutationResult, useQuery, UseQueryResult } from '@tanstack/react-query';

import {
  ApprovalContentRequestDto,
  ApproveDataDto,
  ApproveErrorDto,
  AssignDataDto,
  AssignErrorDto,
  AssignPayloadDto,
  FindByResourceId1DataDto,
  FindByResourceId1ErrorDto,
  GetLatestByInterfaceResourceIdDataDto,
  GetLatestByInterfaceResourceIdErrorDto,
  ReAssignPayloadDto,
  RejectDataDto,
  RejectErrorDto,
} from '@/apis/generated/data-contracts';
import { DeployApprovalDocumentManagement } from '@/apis/generated/DeployApprovalDocumentManagement';

import httpClient from '@/config/httpClient';

const deployApprovalDocumentManagementApi = new DeployApprovalDocumentManagement(httpClient);

export const queryKeys = {
  getApprovalByResourceId: 'getApprovalByResourceId',
  getApprovalIdByInterfaceId: 'getApprovalIdByInterfaceId',
};

export const useGetDeployApprovalDocument = ({
  resourceId,
  isEnabled = true,
}: {
  resourceId?: number;
  isEnabled?: boolean;
}): UseQueryResult<FindByResourceId1DataDto, FindByResourceId1ErrorDto> => {
  return useQuery({
    queryKey: [queryKeys.getApprovalByResourceId, resourceId],
    queryFn: () => {
      return deployApprovalDocumentManagementApi.findByResourceId1(Number(resourceId));
    },
    enabled: isEnabled && (resourceId === 0 || !!resourceId),
  });
};

export const useApproveDeployApprovalDocument = (): UseMutationResult<
  ApproveDataDto,
  ApproveErrorDto,
  { resourceId: number; data: ApprovalContentRequestDto }
> => {
  return useMutation({
    mutationFn: ({ data, resourceId }) => {
      return deployApprovalDocumentManagementApi.approve(resourceId, data);
    },
  });
};

export const useRejectDeployApprovalDocument = (): UseMutationResult<
  RejectDataDto,
  RejectErrorDto,
  { resourceId: number; data: ApprovalContentRequestDto }
> => {
  return useMutation({
    mutationFn: ({ data, resourceId }) => {
      return deployApprovalDocumentManagementApi.reject(resourceId, data);
    },
  });
};

export const useAssignDeployApprovalDocument = (): UseMutationResult<
  AssignDataDto,
  AssignErrorDto,
  { data: AssignPayloadDto }
> => {
  return useMutation({
    mutationFn: ({ data }) => {
      return deployApprovalDocumentManagementApi.assign(data);
    },
  });
};

export const useGetDeployApprovalDocumentByInterfaceId = ({
  resourceId,
  isEnabled = true,
}: {
  resourceId?: number;
  isEnabled?: boolean;
}): UseQueryResult<GetLatestByInterfaceResourceIdDataDto, GetLatestByInterfaceResourceIdErrorDto> => {
  return useQuery({
    queryKey: [queryKeys.getApprovalIdByInterfaceId, resourceId],
    queryFn: () => {
      return deployApprovalDocumentManagementApi.getLatestByInterfaceResourceId(Number(resourceId));
    },
    enabled: isEnabled && (resourceId === 0 || !!resourceId),
  });
};

export const useReAssignDeployApproval = (): UseMutationResult<
  AssignDataDto,
  AssignErrorDto,
  { resourceId: number; data: ReAssignPayloadDto }
> => {
  return useMutation({
    mutationFn: ({ resourceId, data }) => {
      return deployApprovalDocumentManagementApi.reAssign(resourceId, data);
    },
  });
};
