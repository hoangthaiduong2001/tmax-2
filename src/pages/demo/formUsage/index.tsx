import { Controller, useForm } from 'react-hook-form';

import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import { Button, Paper, Stack, Typography } from '@mui/material';

import CheckboxControlLabel from '@/components/molecules/formControls/CheckboxControlLabel';
import RadioGroupControlLabel from '@/components/molecules/formControls/RadioGroupControlLabel';
import SearchInputWithModal from '@/components/molecules/formControls/SearchInputWithModal';
import TextFieldControlLabel from '@/components/molecules/formControls/TextFieldControlLabel';
import PageContentWrapper from '@/components/molecules/pageContentWrapper';
import PageTitle from '@/components/molecules/pageTitle';
import Header from '@/components/organisms/header';

import {
  field3CheckboxOptions,
  field3RadioOption,
  formUsageBreadcrumbs,
  initialValuesFormUsage,
} from '@/pages/demo/formUsage/const';
import { FormModel } from '@/pages/demo/formUsage/model';

import { PageActionsWrapper } from '@/styled/components';

// Set up form with validation and controlled inputs
const resolver = classValidatorResolver(FormModel);

const FormUsage = () => {
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver,
    defaultValues: initialValuesFormUsage,
  });

  // Handle form reset
  const handleResetForm = () => {
    reset(initialValuesFormUsage);
  };

  const handleSubmitFormOfMethod2 = handleSubmit((values: FormModel) => {
    console.log(values);
  });

  return (
    <>
      <Header>
        <PageTitle
          breadcrumbs={formUsageBreadcrumbs}
          title="Form Usage Demo Page"
        />
        <PageActionsWrapper>
          <Button
            variant="outlined"
            size="large"
            onClick={() => {
              console.log('Top action button clicked');
            }}
          >
            Top action button
          </Button>
        </PageActionsWrapper>
      </Header>
      <PageContentWrapper>
        {/* We have 2 methods to implement form */}

        {/* Method 1: Not using form to wrap */}
        <Paper sx={{ display: 'flex', flexDirection: 'column', padding: '16px' }}>
          <Typography>Method 1: Not using Form to wrap</Typography>
          <Controller
            name="field1"
            control={control}
            render={({ field: { onChange, value } }) => (
              // Render controlled input field using TextFieldControlLabel
              <TextFieldControlLabel
                placeholder="Text field 1"
                errorMessage={errors.field1?.message || ''}
                onChange={onChange}
                label="Text field"
                value={value}
              />
            )}
          />
          <Controller
            name="field2"
            control={control}
            render={({ field: { value } }) => (
              //Render controlled input field with modal on click magnify icon
              <SearchInputWithModal
                label="Search by open modal"
                value={value}
                placeholder="Input placeholder"
                description="This is description."
                handleSearchIconClick={() => {
                  //handle open modal
                }}
              />
            )}
          />
          <Controller
            name="field3"
            control={control}
            render={({ field: { onChange, value } }) => (
              <RadioGroupControlLabel
                label="Choose true or false"
                options={field3RadioOption}
                value={value || ''}
                onChange={onChange}
              />
            )}
          />
          <Controller
            name="field4"
            control={control}
            render={({ field: { onChange, value } }) => (
              <CheckboxControlLabel
                name="field4"
                label="Checkbox"
                options={field3CheckboxOptions}
                onChange={onChange}
                values={value || []}
              />
            )}
          />
          <Stack
            sx={{ display: 'flex', justifyContent: 'flex-end' }}
            paddingTop="14px"
          >
            <Button
              onClick={handleResetForm}
              sx={{ marginRight: '4px' }}
            >
              RESET
            </Button>
            <Button
              //Because of not using form to wrap all fields, we need to use onClick() to handle submission form
              onClick={() => {
                handleSubmit((data) => {
                  console.log('Table data', data);
                })();
              }}
            >
              SUBMIT
            </Button>
          </Stack>
        </Paper>
        {/* In method 1, we can manage it easily in case there are many fields */}

        {/* Method 2: using form to wrap all fields*/}
        <Paper sx={{ display: 'flex', flexDirection: 'column', marginTop: '24px', padding: '16px' }}>
          <Typography>Method 2: Using form to wrap all field</Typography>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmitFormOfMethod2();
            }}
          >
            <Controller
              name="field5"
              control={control}
              render={({ field: { onChange, value } }) => (
                // Render controlled input field using TextFieldControlLabel
                <TextFieldControlLabel
                  placeholder="Text field 5"
                  errorMessage={errors.field5?.message || ''}
                  onChange={onChange}
                  label="Text field 5"
                  value={value}
                />
              )}
            />
            <Controller
              name="field6"
              control={control}
              render={({ field: { onChange, value } }) => (
                // Render controlled input field using TextFieldControlLabel
                <TextFieldControlLabel
                  placeholder="Text field 6"
                  errorMessage={errors.field2?.message || ''}
                  onChange={onChange}
                  label="Text field 6"
                  value={value}
                />
              )}
            />

            <Button type="submit">SUBMIT</Button>
          </form>
        </Paper>

        {/* In method 2, we can submit form by pressing enter key instead of having to click button */}
      </PageContentWrapper>
    </>
  );
};

export default FormUsage;
