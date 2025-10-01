import { GetBusinessSystemCodeDataDto, GetLowLevelBusinessSystemCodeDataDto } from '@/apis/generated/data-contracts';

const setSystemCodeDataTree = (
  tree: GetBusinessSystemCodeDataDto,
  source?: { [key: string]: GetBusinessSystemCodeDataDto[] }
) => {
  let temp = { ...source };
  const { upper, level, lowerList, code, name } = tree;

  if (upper && Object.keys(upper).length) {
    const upperData = setSystemCodeDataTree(upper, temp);

    temp = { ...temp, ...upperData };
  }

  if (lowerList && lowerList?.length > 0) {
    lowerList.map((item) => {
      const lowerData = setSystemCodeDataTree(item, temp);

      temp = { ...temp, ...lowerData };
    });
  }

  if (temp[level ?? 0]) {
    temp[level ?? 0] = [...temp[level ?? 0], { code, name, level }];
  } else {
    temp[level ?? 0] = [{ code, name, level }];
  }

  return temp;
};

const setLowLevelSystemCode = (
  lowLevelSystemCode: GetLowLevelBusinessSystemCodeDataDto,
  setState: React.Dispatch<React.SetStateAction<GetBusinessSystemCodeDataDto>>
) => {
  if (lowLevelSystemCode && lowLevelSystemCode.length) {
    setState((state) => {
      const newData = { ...state };

      Object.keys(state).map((item) => {
        if (lowLevelSystemCode[0].level && lowLevelSystemCode[0].level < Number(item)) {
          delete newData[item];
        }
      });

      return {
        ...newData,
        [lowLevelSystemCode[0].level ?? 0]: lowLevelSystemCode.map((value) => value),
      };
    });
  }
};

export { setLowLevelSystemCode, setSystemCodeDataTree };
