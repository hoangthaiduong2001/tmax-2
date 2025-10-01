import { useQuery, UseQueryResult } from '@tanstack/react-query';

import {
  ErrorResponseDto,
  FindTemplatesDataDto,
  FindTemplatesErrorDto,
  GetByResourceIdDataDto,
  TemplatePageQueryDto,
} from '@/apis/generated/data-contracts';
import { ResourceTemplate } from '@/apis/generated/ResourceTemplate';
import { removeEmptyProperties } from '@/utils/helpers/format';

import httpClient from '@/config/httpClient';

export const queryKeys = {
  getAll: 'getResourceTemplateList',
  getResourceTemplateByResourceId: 'getResourceTemplateByResourceId',
};

const resourceTemplateApi = new ResourceTemplate(httpClient);

export const useGetResourceTemplateList = ({
  queryParams,
}: {
  queryParams: TemplatePageQueryDto;
}): UseQueryResult<FindTemplatesDataDto, FindTemplatesErrorDto> => {
  return useQuery({
    queryKey: [queryKeys.getAll, queryParams],
    queryFn: () => {
      return resourceTemplateApi.findTemplates({ pageQuery: removeEmptyProperties(queryParams) });
    },
    keepPreviousData: true,
  });
};

export const useGetResourceTemplate = ({
  resourceId,
  onError,
}: {
  resourceId: number;
  onError?: (res: ErrorResponseDto) => void;
}): UseQueryResult<GetByResourceIdDataDto> => {
  return useQuery({
    queryKey: [queryKeys.getResourceTemplateByResourceId, resourceId],
    queryFn: () => {
      return resourceTemplateApi.getByResourceId(resourceId);
    },
    onError,
  });
};
