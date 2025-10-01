import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

import { CommonMessageTableModel } from '@/pages/common-message/model';

export class TableModel {
  @ValidateNested({ each: true })
  @Type(() => CommonMessageTableModel)
  formData!: CommonMessageTableModel[];
}
