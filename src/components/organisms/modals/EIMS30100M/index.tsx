import { useEffect, useState } from 'react';

import { Box, Button } from '@mui/material';

import SystemCodeFilterPanel from '@/components/organisms/modals/EIMS30100M/components/Filter';
import SystemCodeTableList from '@/components/organisms/modals/EIMS30100M/components/TableList';
import { ISearchSystemCode, ISearchSystemCodeModal } from '@/components/organisms/modals/EIMS30100M/types';
import FormModal from '@/components/organisms/modals/FormModal';

import {
  GetBusinessSystemCodeDataDto,
  GetBusinessSystemCodeParamsDto,
  SearchOptionEnum,
} from '@/apis/generated/data-contracts';
import { useGetBusinessSystemCode, useGetLowLevelBusinessSystemCode } from '@/apis/hooks/businessSystemCode.hooks';
import { useGetBusinessSystemStructure } from '@/apis/hooks/businessSystemStructure.hooks';
import { Alert } from '@/utils/alert';
import { isSubObject } from '@/utils/helpers/format';
import { setLowLevelSystemCode, setSystemCodeDataTree } from '@/utils/helpers/systemCode';

import { ROOT_NAME } from '@/constants/systemCode';
import { CSystemCode } from '@/types/systemCode';

const SearchSystemCodeModal = ({ onSubmit, modalRef }: ISearchSystemCodeModal) => {
  const [open, setOpen] = useState<boolean>(false);
  const [selectedData, setSelectedData] = useState<ISearchSystemCode>({} as ISearchSystemCode);
  const [data, setData] = useState<GetBusinessSystemCodeDataDto>({});
  const [rootData, setRootData] = useState<GetBusinessSystemCodeDataDto>({});
  const [lowLevelCode, setLowLevelCode] = useState<string>(ROOT_NAME);
  const [query, setQuery] = useState<GetBusinessSystemCodeParamsDto>({
    searchOption: SearchOptionEnum.NAME,
    keyword: '',
  });
  const [clickedTableIndex, setClickedTableIndex] = useState<number>(-1);

  const onChangeClickedTableIndex = (index: number) => {
    setClickedTableIndex(index);
  };

  const { data: systemCodeStructure } = useGetBusinessSystemStructure({
    enabled: open,
    onError: (res) => {
      Alert(res.message || 'Something went wrong', 'Severe');
    },
  });

  const {
    refetch: refetchSystemCode,
    data: systemCodeData,
    isFetching: isSystemCodeFetching,
  } = useGetBusinessSystemCode({
    query: query,
    enabled: open && !!query.keyword,
    onError: (res) => {
      Alert(res.message || 'Something went wrong', 'Severe');
    },
  });

  const { data: lowLevelSystemCodeData, isFetching: isLowLevelSystemCodeFetching } = useGetLowLevelBusinessSystemCode({
    code: lowLevelCode,
    enabled: open,
    onSuccess: (res) => {
      if (lowLevelCode === ROOT_NAME) {
        setRootData(res as GetBusinessSystemCodeDataDto);
      }
    },
    onError: (res) => {
      Alert(res.message || 'Something went wrong', 'Severe');
    },
  });

  const handleModalVisible = (isOpen: boolean) => {
    setOpen(isOpen);
    resetToInitial();
  };

  const handleRowClick = (row: GetBusinessSystemCodeDataDto) => {
    const selectedRow: ISearchSystemCode = {
      code: row.code || '',
      codeName: row.name || '',
      fullName: row.fullName || '',
      resourceId: row.resourceId ? String(row.resourceId) : '',
      name: row.name || '',
    };
    setSelectedData(selectedRow);
    setLowLevelCode(row.code || '');
  };

  const handleSearch = (values: CSystemCode) => {
    setClickedTableIndex(0);
    if (query.keyword && isSubObject(query, values)) {
      refetchSystemCode();
      return;
    }

    setQuery(values as GetBusinessSystemCodeParamsDto);
  };

  const handleReset = () => {
    setClickedTableIndex(0);
    setLowLevelCode(ROOT_NAME);
    setData({ 1: rootData } as GetBusinessSystemCodeDataDto);
  };

  const resetToInitial = () => {
    setSelectedData({} as ISearchSystemCode);
    setData({});
    setRootData({});
    setLowLevelCode(ROOT_NAME);
    setQuery({
      searchOption: SearchOptionEnum.NAME,
      keyword: '',
    });
  };

  useEffect(() => {
    if (systemCodeData && Object.keys(systemCodeData).length) {
      const data = setSystemCodeDataTree(systemCodeData);

      setData(data);
    }

    if (systemCodeData && !Object.keys(systemCodeData).length) {
      setData({});
    }
  }, [systemCodeData, isSystemCodeFetching]);

  useEffect(() => {
    setLowLevelSystemCode(lowLevelSystemCodeData || [], setData);
  }, [lowLevelSystemCodeData, isLowLevelSystemCodeFetching]);

  return (
    <FormModal
      open={open}
      toggleOpen={handleModalVisible}
      ref={modalRef}
      title="업무 시스템 코드 검색"
      size="xxxl"
    >
      <Box>
        <SystemCodeFilterPanel
          handleSearch={handleSearch}
          handleReset={handleReset}
        />

        <SystemCodeTableList
          handleRowClick={handleRowClick}
          structure={systemCodeStructure?.categoryList || []}
          data={data}
          isClickFetching={isLowLevelSystemCodeFetching}
          isSearchFetching={isSystemCodeFetching}
          onChangeClickedTableIndex={onChangeClickedTableIndex}
          clickedTableIndex={clickedTableIndex}
        />
      </Box>

      <Box
        component="div"
        display="flex"
        justifyContent="flex-end"
        paddingTop={5}
        gap={3}
      >
        <Button
          variant="text"
          color="inherit"
          onClick={() => {
            modalRef.current?.hide();
          }}
        >
          취소
        </Button>
        <Button
          disabled={!Object.keys(selectedData).length}
          onClick={() => {
            onSubmit({
              ...selectedData,
              fullName: systemCodeData?.fullName || '',
            });
            modalRef.current?.hide();
          }}
        >
          추가
        </Button>
      </Box>
    </FormModal>
  );
};

export default SearchSystemCodeModal;
