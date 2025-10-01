import { useMutation, UseMutationResult } from '@tanstack/react-query';

import {
  DownloadDataDto,
  DownloadErrorDto,
  FileUploadDataDto,
  FileUploadErrorDto,
  FileUploadPayloadDto,
} from '@/apis/generated/data-contracts';
import { File } from '@/apis/generated/File';

import httpClient from '@/config/httpClient';

const fileApi = new File(httpClient);

export const usePostFile = (): UseMutationResult<
  FileUploadDataDto,
  FileUploadErrorDto,
  FileUploadPayloadDto,
  unknown
> => {
  return useMutation({
    mutationFn: (payload: FileUploadPayloadDto) => {
      return fileApi.fileUpload(payload);
    },
  });
};

export const useDownloadFile = (): UseMutationResult<DownloadDataDto, DownloadErrorDto, number, unknown> => {
  return useMutation({
    mutationFn: (resourceId: number) => {
      return fileApi.download(resourceId, { format: 'blob' });
    },
  });
};
