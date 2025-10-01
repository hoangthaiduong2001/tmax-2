import { ReactNode } from 'react';

import { ButtonProps } from '@mui/material';

export type SubtitleProps = {
  color?: 'primary' | 'secondary' | string;
};

export type CollapsibleItemProps = {
  children: ReactNode;
  title: string;
  subTile?: string;
  helperMessage?: string;
  required?: boolean;
  endButton?: { props?: ButtonProps; title: string };
  subTitleSlot?: SubtitleProps;
  defaultExpanded?: boolean;
};
