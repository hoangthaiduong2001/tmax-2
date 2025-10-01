import { useMemo } from 'react';

import { useGetCommonCodeByCode } from '@/apis/hooks/commonCode.hooks';
import { useGetMessageTypeCodeList } from '@/apis/hooks/messageType.hook';
import { Alert } from '@/utils/alert';
import { convertToOptionList } from '@/utils/helpers/format';

import { allDropdownOptions, messageTypeOptions } from '@/constants/common';
import { IOption } from '@/types/common';

export enum EDefaultOption {
  ALL = 'ALL',
  MESSAGE = 'MESSAGE',
}

type Props = {
  code: string;
  hasAllOption?: boolean;
  labelName?: string;
  valueName?: string;
  typeDefault?: EDefaultOption.ALL | EDefaultOption.MESSAGE;
  useDefaultError?: boolean;
  upperCaseLabel?: boolean;
  isEnabled?: boolean;
};

export const useGetOptionsByCommonCode = ({
  code,
  hasAllOption,
  labelName = 'name',
  valueName = 'code',
  typeDefault = EDefaultOption.ALL,
  useDefaultError = false,
  upperCaseLabel = false,
  isEnabled = true,
}: Props): IOption<string>[] => {
  const defaultOption = typeDefault === EDefaultOption.ALL ? allDropdownOptions : messageTypeOptions[0];

  const { data } = useGetCommonCodeByCode({
    enabled: isEnabled,
    code,
    onError: (res) => {
      if (useDefaultError) {
        Alert(res.message || 'Something went wrong', 'Severe');
      }
    },
  });

  const options: IOption<string>[] = useMemo(() => {
    let result: IOption<string>[] | undefined = [];
    if (!data) {
      if (hasAllOption) {
        result.push(defaultOption);
      }

      return result;
    }

    result = convertToOptionList(data.properties, labelName, valueName, upperCaseLabel);

    if (hasAllOption) {
      result.unshift(defaultOption);
    }
    return result;
  }, [data]);

  return options;
};

export const useGetOptionsByMessageTypeCodeList = ({
  hasAllOption,
  typeDefault = EDefaultOption.ALL,
  useDefaultError = false,
}: { hasAllOption?: boolean } & { typeDefault?: EDefaultOption.ALL | EDefaultOption.MESSAGE } & {
  useDefaultError?: boolean;
}): IOption<string>[] => {
  const defaultOption = typeDefault === EDefaultOption.ALL ? allDropdownOptions : messageTypeOptions[0];

  const { data } = useGetMessageTypeCodeList({
    onError: (res) => {
      if (useDefaultError) {
        Alert(res.message || 'Something went wrong', 'Severe');
      }
    },
  });

  const options: IOption<string>[] = useMemo(() => {
    let result: IOption<string>[] = [];
    if (!data) {
      if (hasAllOption) {
        result.push(defaultOption);
      }

      return result;
    }

    result = data.map((value) => {
      return { label: value.messageTypeName ?? '', value: value.messageType ?? '' };
    });

    if (hasAllOption) {
      result.unshift(defaultOption);
    }
    return result;
  }, [data]);

  return options;
};
