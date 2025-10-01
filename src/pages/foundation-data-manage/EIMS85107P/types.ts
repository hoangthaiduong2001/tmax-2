import { MessageTypeFieldDto, UpdateMessageTypeRequestDto } from '@/apis/generated/data-contracts';

export interface IOptionList {
  [key: string]: string;
}

export type TEditExMessageManageData = {
  formData: MessageTypeFieldDto[];
};

export type TEditExMessageManagePayload = { data: UpdateMessageTypeRequestDto; resourceId: number };
