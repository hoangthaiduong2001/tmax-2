import { Controller, useForm } from 'react-hook-form';

import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import { Box, Button, Grid, List, ListItem, Typography } from '@mui/material';

import CmDropdown from '@/components/atoms/dropdown';
import CommonTextField from '@/components/atoms/input/CommonTextField';

import { systemCodeInitialValues, systemCodeSearchOptions } from '@/constants/systemCode';
import { FilterFormActions, FormContainer, FormControlContainer, StyledPageContentSection } from '@/styled/components';
import { CSystemCode } from '@/types/systemCode';

const resolver = classValidatorResolver(CSystemCode);

const SystemCodeFilterPanel = ({
  handleSearch,
  handleReset,
}: {
  handleSearch: (values: CSystemCode) => void;
  handleReset: () => void;
}) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({ resolver, values: systemCodeInitialValues });

  const handleSubmitForm = handleSubmit((values) => {
    handleSearch({ ...values });
  });

  return (
    <StyledPageContentSection>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmitForm();
        }}
      >
        <FormContainer columns={1}>
          <FormControlContainer>
            <Grid container>
              <Grid
                item
                xs={2}
                padding={3}
                bgcolor={(theme) => theme.palette.neutralLight[50]}
                borderRight={(theme) => `1px solid ${theme.palette.border['01']}`}
              >
                <Box
                  height="100%"
                  display="flex"
                  alignItems="center"
                >
                  조회조건
                </Box>
              </Grid>
              <Grid
                item
                xs={10}
              >
                <Grid
                  container
                  padding={3}
                  columnSpacing={2}
                >
                  <Grid
                    item
                    xs={2}
                  >
                    <Controller
                      name="searchOption"
                      control={control}
                      render={({ field: { onChange, value } }) => (
                        <CmDropdown
                          data={systemCodeSearchOptions}
                          value={value}
                          onChange={onChange}
                          placeholder="ID"
                        />
                      )}
                    />
                  </Grid>
                  <Grid
                    item
                    xs={10}
                  >
                    <Controller
                      name="keyword"
                      control={control}
                      render={({ field: { onChange, value } }) => (
                        <CommonTextField
                          width="100%"
                          hiddenLabel
                          margin="none"
                          value={value}
                          onChange={onChange}
                          placeholder="검색어를 정확하게 입력하세요. (exact 검색)"
                          errorMessage={errors.keyword?.message}
                        />
                      )}
                    />
                  </Grid>
                  <Grid
                    item
                    xs={12}
                  >
                    <List
                      sx={{
                        marginTop: (theme) => theme.spacing(3),
                        padding: 0,
                        listStyleType: 'disc',
                        listStylePosition: 'inside',
                        color: (theme) => theme.palette.neutralLight[400],
                      }}
                    >
                      <ListItem
                        sx={{
                          padding: 0,
                          display: 'list-item',
                        }}
                      >
                        <Typography>코드로 검색시 최소 3자리 이상 입력하세요.</Typography>
                      </ListItem>
                      <ListItem
                        sx={{
                          padding: 0,
                          display: 'list-item',
                        }}
                      >
                        <Typography>{'시스템코드 체계: 시스템 > 어플리케이션 > 모듈'}</Typography>
                      </ListItem>
                    </List>
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </FormControlContainer>
        </FormContainer>
        <FilterFormActions>
          <Button
            variant="text"
            color="secondary"
            onClick={() => {
              reset(systemCodeInitialValues);
              handleReset();
            }}
          >
            초기화
          </Button>
          <Button
            type="submit"
            variant="contained"
            size="medium"
            className="pageSearchButton"
          >
            검색
          </Button>
        </FilterFormActions>
      </form>
    </StyledPageContentSection>
  );
};

export default SystemCodeFilterPanel;
