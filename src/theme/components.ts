import ExpandMoreSharpIcon from '@mui/icons-material/ExpandMoreSharp';
import { Components } from '@mui/material';

import layoutTheme from './layout';
import paletteTheme from './palette';

const componentsTheme: Components = {
  MuiTypography: {
    defaultProps: {
      variantMapping: {
        body1: 'span',
        body2: 'span',
        contentTitle: 'span',
        header: 'h1',
        inherit: 'span',
      },
    },
    styleOverrides: {
      h1: {
        fontSize: '40px',
        fontWeight: 'bold',
      },
    },
  },
  MuiTablePagination: {
    defaultProps: {
      labelRowsPerPage: '페이지당 행',
      labelDisplayedRows({ from, to, count }: { from: string | number; to: string | number; count: string | number }) {
        return `${count}개 중 ${from}-${to}`;
      },
    },
  },
  MuiCheckbox: {
    styleOverrides: {
      root: {
        padding: 0,
        borderRadius: '2px',
        height: '18px',
        width: '18px',
        color: paletteTheme.icon.secondary,
        '&:hover': {
          backgroundColor: paletteTheme.layer?.hover03,
        },
        '.MuiSvgIcon-root': {
          height: '18px',
          width: '18px',
        },
        '&.Mui-checked, &.MuiCheckbox-indeterminate': {
          color: paletteTheme.icon.brandSecondary,
        },
        '&.Mui-disabled': {
          color: paletteTheme.icon.disabled,
        },
      },
    },
  },
  MuiTableCell: {
    defaultProps: {
      padding: 'none',
    },
  },
  MuiTooltip: {
    styleOverrides: {
      tooltip: {
        padding: '4px 8px',
        borderRadius: '4px',
        backgroundColor: paletteTheme.neutralDark['800'],
        color: paletteTheme.neutralLight[0],
        ...layoutTheme.customShadow?.['002'],
      },
    },
  },
  MuiOutlinedInput: {
    defaultProps: {
      size: 'small',
    },
    styleOverrides: {
      root: {
        ...layoutTheme.typography.base,
        minHeight: '28px',
        padding: '4px 8px',
        borderColor: paletteTheme.border?.['02'],
        backgroundColor: 'white',
        '&:hover:not(.Mui-disabled)': {
          backgroundColor: paletteTheme.field?.hover,
          '&:not(.Mui-focused) fieldset': {
            border: `1px solid ${paletteTheme.border?.['04']}`,
          },
        },
        '&.Mui-focused:not(.Mui-readOnly)': {
          fieldset: {
            border: `2px solid ${paletteTheme.border?.brandPrimary}`,
          },
          backgroundColor: 'white',
        },
        '&.Mui-disabled:not(.Mui-readOnly)': {
          borderColor: paletteTheme.border?.disabled,
          '&:has(.MuiSelect-select)': {
            borderColor: paletteTheme.border?.['02'],
            backgroundColor: paletteTheme.background?.['03'],
          },
        },
        '&.Mui-readOnly:not(.Mui-disabled)': {
          borderColor: paletteTheme.border?.['02'],
          backgroundColor: paletteTheme.background?.['03'],
          '&.Mui-focused fieldset ': {
            borderColor: paletteTheme.border?.['04'],
          },
        },

        '& .MuiOutlinedInput-input': {
          padding: 0,
        },
        '&.Mui-error': {
          '& fieldset': {
            borderColor: `${paletteTheme.status.error} !important`,
          },
        },
      },
    },
  },
  MuiMenuItem: {
    styleOverrides: {
      root: {
        ...layoutTheme.typography.base,
        '&:hover ': {
          backgroundColor: paletteTheme.layer?.hover01,
        },
        '&.Mui-selected': {
          backgroundColor: `${paletteTheme.layer?.active01} !important`,
          '&:hover': {
            backgroundColor: paletteTheme.layer?.hover01,
          },
        },
      },
    },
  },
  MuiInputBase: {
    styleOverrides: {
      input: {
        ...layoutTheme.typography.base,
      },
    },
  },
  MuiButton: {
    defaultProps: {
      size: 'small',
      variant: 'contained',
      color: 'primary',
    },
    variants: [
      {
        props: { color: 'error', variant: 'contained' },
        style: {
          backgroundColor: paletteTheme.button.danger,
          '&:hover': {
            backgroundColor: paletteTheme.button.dangerHover,
          },
          '&.Mui-focusVisible': {
            backgroundColor: paletteTheme.button.dangerActive,
          },
          '&.Mui-disabled': {
            backgroundColor: paletteTheme.button.primaryDisabled,
            color: paletteTheme.neutralLight[300],
            '& .MuiButton-startIcon > svg path': {
              fill: paletteTheme.neutralLight[200],
            },
          },
        },
      },
      {
        props: { color: 'secondary', variant: 'text' },
        style: {
          backgroundColor: 'transparent',
          '&:hover': {
            backgroundColor: paletteTheme.button.secondaryHover01,
          },
          '&.Mui-focusVisible': {
            backgroundColor: paletteTheme.button.secondaryActive01,
          },
          '&.Mui-disabled': {
            color: paletteTheme.text.disabled,
          },
        },
      },
      {
        props: { color: 'secondary', variant: 'outlined' },
        style: {
          backgroundColor: 'white',
          borderColor: paletteTheme.border?.['02'],
          '&:hover': {
            backgroundColor: paletteTheme.button.secondaryHover01,
            borderColor: paletteTheme.border?.['02'],
          },
          '&.Mui-focusVisible': {
            backgroundColor: paletteTheme.button.secondaryActive01,
          },
          '&.Mui-disabled': {
            color: paletteTheme.text.disabled,
          },
        },
      },
      {
        props: { color: 'secondary', variant: 'contained' },
        style: {
          backgroundColor: paletteTheme.button.secondary01,
          '&:hover': {
            backgroundColor: paletteTheme.button.secondaryHover02,
          },
          '&.Mui-focusVisible': {
            backgroundColor: paletteTheme.button.secondaryActive02,
          },
          '&.Mui-disabled': {
            color: paletteTheme.text.disabled,
            backgroundColor: paletteTheme.neutralLight[50],
          },
        },
      },
      {
        props: { color: 'secondary' },
        style: {
          color: paletteTheme.text.primary,
        },
      },
      {
        props: { color: 'primary', variant: 'contained' },
        style: {
          backgroundColor: paletteTheme.button.primary,
          color: paletteTheme.text.inverse,
          '&:hover': {
            backgroundColor: paletteTheme.button.primaryHover,
          },
          '&.Mui-disabled': {
            backgroundColor: paletteTheme.button.primaryDisabled,
            color: paletteTheme.neutralLight[300],
            '& .MuiButton-startIcon > svg path': {
              fill: paletteTheme.neutralLight[200],
            },
          },
          '&.Mui-focusVisible': {
            backgroundColor: paletteTheme.button.primaryActive,
          },
        },
      },
      {
        props: { color: 'primary', variant: 'text' },
        style: {
          color: paletteTheme.button.primary,
          '&:hover': {
            backgroundColor: paletteTheme.button.secondaryHover01,
          },
          '&.Mui-disabled': {
            color: paletteTheme.text.disabled,
          },
        },
      },
      {
        props: { color: 'primary', variant: 'outlined' },
        style: {
          color: paletteTheme.button.primary,
          borderColor: paletteTheme.button.primary,
          '&:hover, &:active': {
            backgroundColor: paletteTheme.button.secondaryHover01,
          },
          '&.Mui-focusVisible': {
            backgroundColor: paletteTheme.button.secondaryActive01,
          },
          '&.Mui-disabled': {
            color: paletteTheme.text.disabled,
            borderColor: paletteTheme.border.disabled,
          },
        },
      },
    ],
    styleOverrides: {
      root: {
        gap: '4px',
        boxShadow: 'none',
        minWidth: 'unset',
        justifyContent: 'center',
        textTransform: 'inherit',
        '&:hover': { boxShadow: 'none' },
        '&.Mui-focusVisible': {
          boxShadow: 'none',
        },
        '&.MuiButton-sizeSmall, &.MuiButton-sizeMedium ': {
          ...layoutTheme.typography.buttonNormal,
          padding: '4px 8px',
          '&.pageSearchButton': {
            minWidth: 73,
          },
          '&.modalSearchButton': {
            minWidth: 65,
          },
        },
        '&.MuiButton-sizeLarge': {
          ...layoutTheme.typography.buttonLarge,
          padding: '6px 16px',
          height: 36,
        },
        '&.Mui-disabled': {
          cursor: 'not-allowed',
        },
      },
      startIcon: {
        margin: 0,
        padding: 0,
        alignItems: 'center',
        justifyContent: 'center',
        '&.MuiButton-sizeSmall': {
          width: 18,
          height: 18,
          '& svg': {
            width: 15,
            height: 15,
          },
        },
        '&.MuiButton-sizeLarge': {
          width: 20,
          height: 20,
          '& svg': {
            width: 18,
            height: 18,
          },
        },
      },
    },
  },
  MuiIconButton: {
    defaultProps: { size: 'medium' },
    variants: [
      {
        props: { size: 'medium' },
        style: {
          root: {
            width: 24,
            height: 24,
          },
        },
      },
      {
        props: { size: 'small' },
        style: {
          root: {
            width: 18,
            height: 18,
          },
        },
      },
    ],
    styleOverrides: {
      root: {
        padding: 0,
        margin: 0,
      },
      sizeSmall: {
        width: 18,
        height: 18,
        '& > svg': { width: 18, height: 18 },
      },
      sizeMedium: {
        width: 24,
        height: 24,
      },
    },
  },
  MuiSelect: {
    defaultProps: {
      IconComponent: ExpandMoreSharpIcon,
    },
    styleOverrides: {
      iconOpen: {
        // fill: `${paletteTheme.icon.brandPrimary} !important`,
      },
    },
  },
  MuiTableHead: {
    styleOverrides: {
      root: {
        borderBottom: `2px solid ${paletteTheme.border?.['02']}`,
        height: '40px !important',
        '& .MuiTableCell-root': {
          ...layoutTheme.typography.listTitle,
          color: paletteTheme.text.secondary,
          padding: '8px 10px',
        },
      },
    },
  },
  MuiTableBody: {
    styleOverrides: {
      root: {
        '& .MuiTableRow-root': {
          borderBottom: `1px solid ${paletteTheme.border?.['02']}`,
          height: '32px !important',
          '& .MuiTableCell-root': {
            ...layoutTheme.typography.base,
            color: paletteTheme.text.primary,
            padding: '6px 8px',
          },
          '&.Mui-selected': {
            backgroundColor: paletteTheme.layer?.accentSelected01,
          },
        },
      },
    },
  },
  MuiToolbar: {
    styleOverrides: {
      root: {
        minHeight: 'unset !important',
      },
    },
  },
  MuiChip: {
    defaultProps: {
      color: 'primary',
      variant: 'outlined',
    },
    styleOverrides: {
      root: {
        fontFamily: '"NotoSansCJKKR", sans-serif',

        padding: '2px 8px',
        height: '24px',
        gap: 4,

        '&:active': { boxShadow: 'none' },
      },
      label: {
        padding: 0,
        ...layoutTheme.typography.base,
        lineHeight: 'unset',
      },
      deleteIcon: {
        fontSize: '14px',
        color: paletteTheme.icon.secondary,
        margin: 0,
        '&:hover': {
          color: paletteTheme.icon.primary,
        },
      },
      icon: {
        margin: 0,
      },
    },
    variants: [
      {
        props: { color: 'primary', variant: 'filled' },
        style: ({ theme }) => ({
          backgroundColor: theme.palette.purple[50],
          '&:hover': {
            backgroundColor: 'transparent',
          },
          '.MuiChip-label': {
            color: theme.palette.text.brandPrimary,
          },
        }),
      },
      {
        props: { color: 'secondary', variant: 'filled' },
        style: ({ theme }) => ({
          backgroundColor: theme.palette.grey[400],
          '&:hover': {
            backgroundColor: 'transparent',
          },
          '.MuiChip-label': {
            color: theme.palette.grey[600],
          },
        }),
      },
      {
        props: { disabled: true, variant: 'filled' },
        style: ({ theme }) => ({
          backgroundColor: theme.palette.background['03'],
          '&:hover': {
            backgroundColor: 'transparent',
          },
          '.MuiChip-label': {
            color: theme.palette.text.disabled,
          },
        }),
      },

      {
        props: { color: 'error', variant: 'filled' },
        style: ({ theme }) => ({
          backgroundColor: theme.palette.red[50],
          // '&:hover': {
          //   backgroundColor: 'transparent',
          // },
          '.MuiChip-label': {
            color: theme.palette.red[500],
          },
        }),
      },

      {
        props: { color: 'warning', variant: 'filled' },
        style: ({ theme }) => ({
          backgroundColor: theme.palette.yellow[50],
          // '&:hover': {
          //   backgroundColor: 'transparent',
          // },
          '.MuiChip-label': {
            color: theme.palette.yellow[500],
          },
        }),
      },
    ],
  },
  MuiDialog: {
    styleOverrides: {
      paper: {
        maxHeight: '80vh',
        margin: 0,
        ...layoutTheme.customShadow?.['005'],
        '& > div.MuiDialogContent-root': {
          padding: '16px 20px 20px',
        },
      },
      root: {
        zIndex: 1000,
        '& .MuiButton-root': {
          padding: '4px 16px !important',
          flexShrink: 0,
        },
      },
    },
    variants: [
      { props: { maxWidth: 'sm' }, style: { paper: { maxWidth: '100px !important' } } },
      { props: { maxWidth: 'md' }, style: { paper: { maxWidth: '800px' } } },
      { props: { maxWidth: 'lg' }, style: { paper: { maxWidth: '720px' } } },
      { props: { maxWidth: 'xl' }, style: { paper: { maxWidth: '1000px' } } },
    ],
  },
  MuiDialogActions: {
    styleOverrides: {
      root: {
        padding: '0 20px 20px',
      },
    },
  },
  MuiDialogTitle: {
    styleOverrides: {
      root: {
        padding: '20px 20px 0px',
      },
    },
  },
  MuiRadio: {
    defaultProps: {
      size: 'small',
    },
    styleOverrides: {
      root: {
        height: 28,
        width: 28,
        '& span svg': {
          height: 18,
          width: 18,
        },
        color: paletteTheme.icon.secondary,
        '&.Mui-checked': {
          color: paletteTheme.icon.brandSecondary,
        },
        '&.Mui-disabled': {
          color: paletteTheme.icon.disabled,
        },
      },
    },
  },
  MuiFormControlLabel: {
    styleOverrides: {
      label: {
        ...layoutTheme.typography.base,
      },
    },
  },
  MuiLink: {
    styleOverrides: {
      root: {
        '&:hover': {
          cursor: 'pointer',
        },
      },
    },
  },
  MuiListItemIcon: {
    styleOverrides: {
      root: {
        minWidth: 'unset',
        color: 'inherit',
      },
    },
  },
  MuiListItemButton: {
    styleOverrides: {
      root: {
        padding: '8px',
        '&:hover': {
          backgroundColor: 'transparent',
        },
      },
    },
  },
  MuiFormHelperText: {
    styleOverrides: {
      root: {
        margin: '3px 0 0',
        fontSize: '11px',
      },
    },
  },
  MuiPaper: {
    styleOverrides: {
      root: {
        ...layoutTheme.customShadow?.['005'],
      },
    },
  },
  MuiStack: {
    defaultProps: {
      direction: 'row',
    },
  },
  MuiTabs: {
    styleOverrides: {
      indicator: {
        top: 0,
      },
      root: {
        '& .MuiTabs-flexContainer': {
          borderBottom: `1px solid ${paletteTheme.border['02']}`,
        },
      },
    },
    variants: [
      {
        props: { textColor: 'secondary' },
        style: ({ theme }) => ({
          root: {
            '& .Mui-selected': {
              color: theme.palette.text.primary,
            },
            '& .MuiTabs-indicator': {
              backgroundColor: 'red',
            },
          },
        }),
      },
    ],
  },
  MuiTab: {
    defaultProps: { disableRipple: true },
    styleOverrides: {
      root: {
        minHeight: '36px',
        padding: '8px 16px 7px',
        borderStyle: 'solid',
        borderColor: paletteTheme.border['02'],
        borderWidth: '0 0 1px',
        marginBottom: '-1px',
        fontWeight: layoutTheme.typography.fontWeightRegular,

        '&.MuiTab-textColorSecondary': {
          color: paletteTheme.text.secondary,
        },
        '&.Mui-selected': {
          background: paletteTheme.background['01'],
          borderWidth: '0 1px',
          fontWeight: layoutTheme.typography.fontWeightMedium,

          '&.MuiTab-textColorSecondary': {
            color: paletteTheme.text.primary,
          },
        },
        '&:hover:not(.Mui-selected)': {
          borderBottom: `2px solid ${paletteTheme.border['02']}`,
          padding: '8px 16px 6px',
        },
      },
    },
  },
};

export default componentsTheme;
