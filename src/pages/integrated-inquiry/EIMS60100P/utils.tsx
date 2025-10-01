import { RefObject } from 'react';

import { Typography } from '@mui/material';

import {
  InterfaceDefinitionInfoDto,
  InterfaceDefinitionInfoStateEnum,
  UserDto,
  UserRoleEnum,
} from '@/apis/generated/data-contracts';
import { stateInterfaceOptions, stateMappings } from '@/pages/integrated-inquiry/EIMS60100P/const';
import { ErrorUnderline } from '@/pages/integrated-inquiry/EIMS60100P/styled';
import { getLabel } from '@/utils/helpers/format';

import { IDialogBaseRef } from '@/types/common';
import { ITableViewColumnOption } from '@/types/tableView';

export const convertStatesToEnum = (state: string) => stateMappings[state];

export const appendIfValue = (key: string, value: string | string[] | boolean | undefined, params: URLSearchParams) => {
  if (value !== undefined && value !== null) {
    const values = Array.isArray(value) ? value : [value];
    values.forEach((val) => {
      if (val) {
        params.append(key, String(val));
      }
    });
  }
};

export const customStateColumnOptionInterface = (
  user?: UserDto | null,
  setResourceId?: React.Dispatch<React.SetStateAction<number>>,
  columnOptionsInterface?: ITableViewColumnOption<InterfaceDefinitionInfoDto>[],
  firstModalRef?: RefObject<IDialogBaseRef>,
  secondModalRef?: RefObject<IDialogBaseRef>,
  thirdModalRef?: RefObject<IDialogBaseRef>
) => {
  return (
    columnOptionsInterface?.map((item) =>
      item.field === 'state'
        ? {
            ...item,
            valueRenderAs: (rowData: InterfaceDefinitionInfoDto) => {
              const { state, resourceId = 0, creator } = rowData;
              const isErrorOrRejected =
                state === InterfaceDefinitionInfoStateEnum.DEPLOY_ERROR ||
                state === InterfaceDefinitionInfoStateEnum.APPROVAL_REJECTED;

              return (
                <>
                  {isErrorOrRejected ? (
                    <ErrorUnderline
                      onClick={(e) => {
                        e.stopPropagation();
                        setResourceId?.(resourceId);
                        if (state === InterfaceDefinitionInfoStateEnum.DEPLOY_ERROR) {
                          firstModalRef?.current?.show(); // 30124
                          return;
                        }

                        if (user?.role === UserRoleEnum.ROLE_ADMIN || user?.name === creator?.name) {
                          secondModalRef?.current?.show(); // 30118
                          return;
                        }

                        thirdModalRef?.current?.show(); // 30117
                      }}
                    >
                      {getLabel(state, stateInterfaceOptions)}
                    </ErrorUnderline>
                  ) : (
                    <Typography> {getLabel(state as string, stateInterfaceOptions)}</Typography>
                  )}
                </>
              );
            },
          }
        : item
    ) || []
  );
};
