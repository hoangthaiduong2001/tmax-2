import { messageTypeOptions } from '@/constants/common';

export const formatResourceIdRule = ({
  category = '',
  processingClassification = '',
  processingMethod = '',
  channelCode = '',
  sourceSystemCode = '',
  targetSystemCode = '',
  serialNumber = '',
}: {
  category: string;
  processingClassification: string;
  processingMethod: string;
  channelCode: string;
  sourceSystemCode: string;
  targetSystemCode: string;
  serialNumber: string;
}): string => {
  const messageTypeDeafaultOption = messageTypeOptions[0].value;

  return `${channelCode}${sourceSystemCode}${
    category !== messageTypeDeafaultOption ? category.charAt(0) : ''
  }${targetSystemCode}${
    processingClassification !== messageTypeDeafaultOption ? processingClassification?.charAt(0) : ''
  }${processingMethod !== messageTypeDeafaultOption ? processingMethod?.charAt(0) : ''}${serialNumber}`;
};

export const formatInterfaceId = (
  channelCode = '',
  sourceSystemCode = '',
  category = '',
  targetSystemCode = '',
  processingClassification = '',
  processingMethod = '',
  serialNumber = ''
) => {
  const interfaceId = [
    channelCode,
    sourceSystemCode,
    category,
    targetSystemCode,
    processingClassification,
    processingMethod,
    serialNumber,
  ];
  const interfaceIdChar = [];

  for (let i = 0; i < interfaceId.length; i++) {
    if (interfaceId[i] === '') {
      interfaceIdChar.push('', '-');
      continue;
    }

    if (i === 2 || i === 4 || i === 5) {
      if (interfaceId[i] === messageTypeOptions[0].value) {
        interfaceIdChar.push('', '-');
        continue;
      }

      interfaceIdChar.push(interfaceId[i].charAt(0), '-');
      continue;
    }

    interfaceIdChar.push(...interfaceId[i].split(''));
    if (i === interfaceId.length - 1) continue;
    interfaceIdChar.push('-');
  }
  return interfaceIdChar;
};
