import { Controller, useForm } from 'react-hook-form';

import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import { Button, Grid } from '@mui/material';

import CmDropdown from '@/components/atoms/dropdown';
import CommonTextField from '@/components/atoms/input/CommonTextField';
import { StyledModalFormWrapper } from '@/components/organisms/modals/EIMS30100M/styled';

import { systemCodeInitialValues, systemCodeSearchOptions } from '@/constants/systemCode';
import { componentSize } from '@/constants/theme';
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
    <StyledModalFormWrapper
      onSubmit={(e) => {
        e.preventDefault();
        handleSubmitForm();
      }}
    >
      <Grid
        container
        spacing={4}
      >
        <Grid
          item
          container
          spacing={2}
          flex={1}
        >
          <Grid
            item
            sx={{ width: componentSize.dropdownSearchModal }}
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
            flex={1}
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
        </Grid>
        <Grid
          item
          container
          spacing={4}
          xs="auto"
        >
          <Grid
            item
            display="flex"
            justifyContent="center"
          >
            <Button
              type="submit"
              sx={{ width: componentSize.buttonSearchModal }}
            >
              검색
            </Button>
          </Grid>
          <Grid
            item
            display="flex"
            justifyContent="center"
          >
            <Button
              variant="text"
              color="inherit"
              onClick={() => {
                reset(systemCodeInitialValues);
                handleReset();
              }}
            >
              초기화
            </Button>
          </Grid>
        </Grid>
      </Grid>
    </StyledModalFormWrapper>
  );
};

export default SystemCodeFilterPanel;
