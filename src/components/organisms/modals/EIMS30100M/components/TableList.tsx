import { Box } from '@mui/material';

import SystemCodeTable from '@/components/organisms/systemCode/Table';

import { BusinessSystemCategoryDto, GetBusinessSystemCodeDataDto } from '@/apis/generated/data-contracts';

import { maxModalBodyHeightWitExtra } from '@/constants/maxModalBodyHeight';

const SystemCodeTableList = ({
  structure = [],
  handleRowClick,
  data = {},
  isClickFetching = false,
  isSearchFetching = false,
  onChangeClickedTableIndex,
  clickedTableIndex,
}: {
  structure: BusinessSystemCategoryDto[];
  handleRowClick: (data: GetBusinessSystemCodeDataDto) => void;
  data: GetBusinessSystemCodeDataDto;
  isClickFetching?: boolean;
  isSearchFetching?: boolean;
  clickedTableIndex: number;
  onChangeClickedTableIndex: (index: number) => void;
}) => {
  return (
    <Box
      component="div"
      marginTop={5}
      maxHeight={maxModalBodyHeightWitExtra('78px')}
      overflow={'auto'}
    >
      <Box
        display="flex"
        columnGap={5}
      >
        {structure && structure.length
          ? structure.map((category, idx) => (
              <Box key={(category.resourceId || idx.toString()) + (category.code || idx.toString())}>
                <SystemCodeTable
                  data={data[category.level ?? 0] ?? []}
                  tableName={category.name || category.code || ''}
                  handleRowClick={(row) => {
                    handleRowClick(row);
                    onChangeClickedTableIndex(idx + 1);
                  }}
                  isLoading={
                    isSearchFetching ? isSearchFetching : clickedTableIndex === idx ? isClickFetching : undefined
                  }
                />
              </Box>
            ))
          : '데이터를 불러올 수 없습니다.'}
      </Box>
    </Box>
  );
};

export default SystemCodeTableList;
