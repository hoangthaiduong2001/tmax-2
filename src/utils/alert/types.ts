type AlertType = 'Severe' | 'Critical' | 'Warning' | 'Info';

type CustomAlertStyle = {
  backgroundColor?: string;
  color?: string;
  icon?: string;
};

type CustomAlertMapType = {
  [key in AlertType]: { variant: string; customStyled?: CustomAlertStyle };
};

export type { AlertType, CustomAlertMapType, CustomAlertStyle };
