import SelectControlLabel from '@/components/molecules/formControls/SelectControlLabel';
import TextFieldControlLabel from '@/components/molecules/formControls/TextFieldControlLabel';
import GridItem from '@/components/molecules/gridItem';

import {
  ExtensionPropertyFieldDto,
  ExtensionPropertyFieldInputTypeEnum,
  MessageTypeFieldDto,
} from '@/apis/generated/data-contracts';

import { IOption } from '@/types/common';

interface IExtensionPropertyField {
  field: ExtensionPropertyFieldDto | MessageTypeFieldDto;
  value: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onChange: (...event: any[]) => any;
}

const ExtensionPropertyField = ({ field, value, onChange }: IExtensionPropertyField) => {
  if (
    field.inputType === ExtensionPropertyFieldInputTypeEnum.SELECT_BOX ||
    field.inputType === ExtensionPropertyFieldInputTypeEnum.COMBO_BOX
  ) {
    return (
      <SelectControlLabel
        label={field?.name || ''}
        options={field?.optionList as IOption<string>[]}
        value={value || field?.defaultValue || ''}
        onChange={onChange}
        required={field?.mandatory}
      />
    );
  }

  if (field.inputType === ExtensionPropertyFieldInputTypeEnum.TEXT) {
    return (
      <TextFieldControlLabel
        label={field?.name || ''}
        value={value || field?.defaultValue || ''}
        onChange={onChange}
        required={field?.mandatory}
      />
    );
  }

  return (
    <GridItem
      label={field?.name || ''}
      content={value || field?.defaultValue}
    />
  );
};

export default ExtensionPropertyField;
