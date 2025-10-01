import { Grid } from '@mui/material';

import SystemCodeTable from '@/components/organisms/systemCode/Table';

import { BusinessSystemCategoryDto, GetBusinessSystemCodeDataDto } from '@/apis/generated/data-contracts';

import { StyledPageContentSection } from '@/styled/components';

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
    <StyledPageContentSection marginTop>
      <Grid
        container
        spacing={5}
      >
        {structure && structure.length ? (
          structure.map((category, idx) => (
            <Grid
              key={(category.resourceId || idx.toString()) + (category.code || idx.toString())}
              item
              xs={4}
            >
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
            </Grid>
          ))
        ) : (
          <Grid item>데이터를 불러올 수 없습니다.</Grid>
        )}
      </Grid>
    </StyledPageContentSection>
  );
};

export default SystemCodeTableList;
