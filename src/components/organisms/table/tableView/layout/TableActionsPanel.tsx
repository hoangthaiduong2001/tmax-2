import { Fragment } from 'react';

import { Button, Divider, Stack } from '@mui/material';

import { IPlainObject } from '@/types/common';
import { ActionType, IActionConfig, TActionElement } from '@/types/tableReducer';

interface IActionPanelProps<TRowDataType> {
  actionConfig: IActionConfig;
  selectedRows?: TRowDataType[];
  dispatch?: (type: ActionType) => void;
}

const TableActionsPanel = <TRowDataType extends IPlainObject>({ actionConfig }: IActionPanelProps<TRowDataType>) => {
  const renderActionControl = (control: TActionElement, actionIndex: number) => {
    switch (control.type) {
      case 'button': {
        const ButtonComponent = control.renderAs ? control.renderAs : Button;
        return (
          <ButtonComponent
            key={actionIndex}
            {...control?.config}
          >
            {control?.config?.label}
          </ButtonComponent>
        );
      }

      default:
        return <Fragment key={actionIndex} />;
    }
  };
  return (
    <Stack
      direction="row"
      justifyContent="space-between"
      alignItems="center"
      spacing={4}
    >
      <Stack
        direction="row"
        spacing={3}
      >
        {actionConfig.primaryActions?.map((action: TActionElement, index: number) => {
          return (
            <Fragment key={index + action.type}>
              {renderActionControl(action, index)}

              {action?.useDivider && (
                <Divider
                  orientation="vertical"
                  variant="middle"
                  flexItem
                />
              )}
            </Fragment>
          );
        })}
      </Stack>
      <Stack
        direction="row"
        spacing={3}
        alignItems="center"
      >
        {actionConfig.advanceActions?.map((action: TActionElement, index: number) => {
          return (
            <Fragment key={index + action.type}>
              {renderActionControl(action, index)}

              {action?.useDivider && (
                <Divider
                  orientation="vertical"
                  variant="middle"
                  flexItem
                />
              )}
            </Fragment>
          );
        })}
      </Stack>
    </Stack>
  );
};

export default TableActionsPanel;
