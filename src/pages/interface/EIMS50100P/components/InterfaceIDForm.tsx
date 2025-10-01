import { Controller } from 'react-hook-form';

import SelectControlLabel from '@/components/molecules/formControls/SelectControlLabel';
import TextFieldControlLabel from '@/components/molecules/formControls/TextFieldControlLabel';
import GridItem from '@/components/molecules/gridItem';

import { IControl } from '@/pages/interface/EIMS50100P/type';
import { useGetOptionsByCommonCode } from '@/utils/hooks/useGetOptionsByCommonCode';

import { FormControlContainer } from '@/styled/components';
import { ECommonCodeByCode, IOption } from '@/types/common';

export interface IInterfaceIDFormProps {
  channelCode: string;
  serialNumber: string;
  version: string;
  interfaceId?: string;
  comments?: string;
}

const InterfaceIDForm = ({ controlForm }: IControl) => {
  const { control, getValues } = controlForm;
  const version = getValues('version');

  const channelCodeList = useGetOptionsByCommonCode({ code: ECommonCodeByCode.CHANNEL_CODE });

  return (
    <>
      <FormControlContainer>
        <Controller
          name="channelCode"
          control={control}
          render={({ field: { onChange, value } }) => (
            <SelectControlLabel
              label="채널코드"
              options={channelCodeList as IOption<string>[]}
              value={value}
              onChange={onChange}
              required
              placeholder="채널코드를 선택하세요."
            />
          )}
        />
      </FormControlContainer>

      <FormControlContainer>
        <Controller
          name="serialNumber"
          control={control}
          render={({ field: { onChange, value } }) => (
            <TextFieldControlLabel
              label="화면일련번호"
              placeholder="10자리 입력"
              autoComplete="off"
              required
              value={value}
              onChange={onChange}
              maxLength={10}
            />
          )}
        />
      </FormControlContainer>

      <FormControlContainer>
        <GridItem
          label="버전"
          content={version}
        />
      </FormControlContainer>

      <FormControlContainer
        span={3}
        columns={1}
      >
        <Controller
          name="comments"
          control={control}
          render={({ field: { onChange, value } }) => (
            <TextFieldControlLabel
              label="설명"
              placeholder="설명 입력"
              autoComplete="off"
              value={value}
              onChange={onChange}
            />
          )}
        />
      </FormControlContainer>
    </>
  );
};

export default InterfaceIDForm;
