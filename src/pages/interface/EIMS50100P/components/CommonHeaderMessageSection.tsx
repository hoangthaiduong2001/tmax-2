import { useEffect, useState } from 'react';
import { Controller } from 'react-hook-form';

import { Box } from '@mui/material';

import { columnViewOptions, commonHeaderMessageDataList } from '@/components/organisms/modals/const';
import TableView from '@/components/organisms/table/tableView';
import useTableView from '@/components/organisms/table/tableView/hooks/useTable';

import ExpandWrapper from '@/pages/interface/EIMS50100P/components/ExpandWrapper';
import { IControl } from '@/pages/interface/EIMS50100P/type';

import { SortDirectionTypes } from '@/constants/table';
import { StyledPageContentSection } from '@/styled/components';

const CommonHeaderMessageSection = ({ controlForm, isViewDetail }: IControl & { isViewDetail: boolean }) => {
  const [isLoading, setIsLoading] = useState(true);

  const {
    dispatch: tableViewDispatch,
    queryParams: tableFilter,
    selectedRows: tableViewSelectedRows,
    tableConfig,
  } = useTableView({
    sortDefault: {
      field: 'no',
      direction: SortDirectionTypes.ASC,
    },
    filterDefault: {},
  });

  useEffect(() => {
    setIsLoading(false);
  }, []);

  return (
    <StyledPageContentSection marginTop>
      {!isViewDetail ? (
        <ExpandWrapper
          title="공통헤더메시지"
          subTitle="인터페이스 기본정보 입력 시 확인가능합니다."
          buttonTitle="공통헤더메시지 불러오기"
          isDisableButton
          required
        >
          <Controller
            name="CommonHeaderMessage"
            control={controlForm.control}
            render={() => (
              <>
                <ExpandWrapper
                  title="공통헤더메시지"
                  subTitle="MESSAGE_ID_001"
                  buttonTitle="불러온메시지 삭제"
                  primarySubTitle
                />
                <ExpandWrapper
                  title="공통헤더메시지"
                  subTitle="MESSAGE_ID_001"
                  primarySubTitle
                />
                <Box marginTop="14px">
                  <TableView
                    primaryKey="no"
                    rows={commonHeaderMessageDataList}
                    selectedRows={tableViewSelectedRows}
                    dispatch={tableViewDispatch}
                    columnOptions={columnViewOptions}
                    isSingleSelect
                    tableName="test"
                    isLoading={isLoading}
                    tableConfig={tableConfig}
                  />
                </Box>
              </>
            )}
          />
        </ExpandWrapper>
      ) : (
        <ExpandWrapper
          title="공통헤더메시지"
          subTitle="MESSAGE_ID_001"
          primarySubTitle
        >
          <Box marginTop="14px">
            <TableView
              primaryKey="no"
              rows={commonHeaderMessageDataList}
              selectedRows={tableViewSelectedRows}
              dispatch={tableViewDispatch}
              columnOptions={columnViewOptions}
              tableConfig={tableConfig}
              isSingleSelect
              tableName="test"
              isLoading={isLoading}
            />
          </Box>
        </ExpandWrapper>
      )}
    </StyledPageContentSection>
  );
};

export default CommonHeaderMessageSection;
