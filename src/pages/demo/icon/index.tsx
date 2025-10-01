import { Grid } from '@mui/material';

import {
  AnalyzingImpactIcon,
  ApprovalDelegationIcon,
  ApprovalIcon,
  ArrowDownIcon,
  ArrowRightIcon,
  BreadcrumbSeparateIcon,
  CheckIcon,
  CheckOutlineCircleIcon,
  DeleteIcon,
  EditIcon,
  FormatPaintIcon,
  HistoryCheckIcon,
  HistoryIcon,
  ImportIcon,
  InformationIcon,
  InterfaceIcon,
  KeyIcon,
  MetaIcon,
  PaintIcon,
  PendingIcon,
  PreviousIcon,
  SaveIcon,
  SearchIcon,
  TemplateIcon,
  UserIcon,
  WarningIcon,
} from '@/assets/icons';

const IconPage = () => {
  const icons = [
    { name: 'AnalyzingImpactIcon', element: <AnalyzingImpactIcon /> },
    { name: 'ApprovalDelegationIcon', element: <ApprovalDelegationIcon /> },
    { name: 'ApprovalIcon', element: <ApprovalIcon /> },
    { name: 'ArrowDownIcon', element: <ArrowDownIcon /> },
    { name: 'ArrowRightIcon', element: <ArrowRightIcon /> },
    { name: 'BreadcrumbSeparateIcon', element: <BreadcrumbSeparateIcon /> },
    { name: 'CheckIcon', element: <CheckIcon /> },
    { name: 'CheckOutlineCircleIcon', element: <CheckOutlineCircleIcon /> },
    { name: 'DeleteIcon', element: <DeleteIcon /> },
    { name: 'EditIcon', element: <EditIcon /> },
    { name: 'FormatPaintIcon', element: <FormatPaintIcon /> },
    { name: 'TemplateIcon', element: <TemplateIcon /> },
    { name: 'HistoryCheckIcon', element: <HistoryCheckIcon /> },
    { name: 'HistoryIcon', element: <HistoryIcon /> },
    { name: 'ImportIcon', element: <ImportIcon /> },
    { name: 'InformationIcon', element: <InformationIcon /> },
    { name: 'InterfaceIcon', element: <InterfaceIcon /> },
    { name: 'KeyIcon', element: <KeyIcon /> },
    { name: 'MetaIcon', element: <MetaIcon /> },
    { name: 'PaintIcon', element: <PaintIcon /> },
    { name: 'PendingIcon', element: <PendingIcon /> },
    { name: 'PreviousIcon', element: <PreviousIcon /> },
    { name: 'SaveIcon', element: <SaveIcon /> },
    { name: 'SearchIcon', element: <SearchIcon /> },
    { name: 'UserIcon', element: <UserIcon /> },
    { name: 'WarningIcon', element: <WarningIcon /> },
  ];

  return (
    <Grid
      container
      spacing={4}
    >
      {icons.map((icon) => (
        <Grid
          key={icon.name}
          item
          display="flex"
          flexDirection="column"
          alignItems="center"
          xs={3}
        >
          {icon.name}
          {icon.element}
        </Grid>
      ))}
    </Grid>
  );
};

export default IconPage;
