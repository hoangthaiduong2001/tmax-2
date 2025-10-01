import React from 'react';

import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { Button, Menu, MenuItem } from '@mui/material';

export interface IButtonMenuConfig {
  placeholder: string;
  options: {
    label: string;
    value: string;
  }[];
}

type ButtonMenuPropsType = {
  config: IButtonMenuConfig;
  onChange: (value: string) => void;
};

function ButtonDropdownMenu({ config, onChange }: ButtonMenuPropsType) {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const onChangeMenuItem = (value: string) => {
    handleClose();
    onChange(value);
  };
  return (
    <div>
      <Button
        id="basic-button"
        aria-controls={open ? 'basic-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={open ? 'true' : undefined}
        onClick={handleClick}
        endIcon={<KeyboardArrowDownIcon />}
        color="secondary"
        variant="outlined"
      >
        {config.placeholder}
      </Button>
      <Menu
        id="basic-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        MenuListProps={{
          'aria-labelledby': 'basic-button',
        }}
      >
        {config.options.map(({ label, value }) => {
          return (
            <MenuItem
              key={value}
              onClick={() => onChangeMenuItem(value)}
            >
              {label}
            </MenuItem>
          );
        })}
      </Menu>
    </div>
  );
}

export { ButtonDropdownMenu };
