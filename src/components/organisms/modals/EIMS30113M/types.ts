import { RefObject } from 'react';

import { IsNotEmpty } from 'class-validator';

import { CommonCodeInfoDto, ErrorResponseDto, ResourcePageCommonCodeInfoDto } from '@/apis/generated/data-contracts';

import { IDialogBaseRef } from '@/types/common';

export class IDirectInput {
  @IsNotEmpty()
  code: string;
  @IsNotEmpty()
  name: string;
}

export interface ISearchCommonCodeModal {
  onSubmit: (data: CommonCodeInfoDto) => void;
  modalRef: RefObject<IDialogBaseRef>;
}

export class CSearchCommonCodeModal {
  select: string;
  field: string;
}

export type GetCommomCodeListDataDto = ResourcePageCommonCodeInfoDto;

export type GetCommomCodeListErrorDto = ErrorResponseDto;

export type CommonCodeFilterFormType = {
  code: string;
  name: string;
  creator: string;
};
