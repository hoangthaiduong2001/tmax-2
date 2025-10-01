import { MessageExtendedPropertyDto } from '@/apis/generated/data-contracts';

const formatProperties = (data: MessageExtendedPropertyDto[] | undefined): MessageExtendedPropertyDto[] => {
  if (!data) return [];

  const temp: MessageExtendedPropertyDto[] = [];

  data.map((item) => {
    const obj = {};

    for (const [key, value] of Object.entries(item)) {
      obj[key] = value;
    }

    temp.push(obj as MessageExtendedPropertyDto);
  });

  return temp;
};

const formatRepeatType = (data: string | undefined): string => {
  if (data === undefined) return 'Not';

  const type = Number(data);

  if (type === 0) return 'Not';
  if (type > 0) return 'Fixed';

  return 'Variable';
};

export { formatProperties, formatRepeatType };
