export type FormContainerProps = {
  columns?: number;
  gap?: number;
  hiddenBorder?: boolean;
};

export type FormControlContainerProps = {
  span?: number;
  hiddenBorder?: boolean;
  columns?: number;
  gap?: number;
  borderAll?: boolean;
};

export interface IStyledPageContentSection {
  marginTop?: boolean;
  marginBottom?: boolean;
  hasPadding?: boolean;
  hasBoxShadow?: boolean;
}
