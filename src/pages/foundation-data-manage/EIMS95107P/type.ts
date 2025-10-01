import { ErrorResponseDto } from '@/apis/generated/data-contracts';
import { CommonCodeModelProperty } from '@/pages/foundation-data-manage/EIMS95107P/model';

export type CreateCommonCodeErrorDto = ErrorResponseDto;

export type TCreateCommonCodeData = {
  formData: CommonCodeModelProperty[];
};
