import { useEffect, useState } from 'react';

import PageTitle from '@/components/molecules/pageTitle';
import Header from '@/components/organisms/header';

import {
  GetBusinessSystemCodeDataDto,
  GetBusinessSystemCodeParamsDto,
  SearchOptionEnum,
} from '@/apis/generated/data-contracts';
import { useGetBusinessSystemCode, useGetLowLevelBusinessSystemCode } from '@/apis/hooks/businessSystemCode.hooks';
import { useGetBusinessSystemStructure } from '@/apis/hooks/businessSystemStructure.hooks';
import SystemCodeFilterPanel from '@/pages/foundation-data-manage/EIMS85102P/components/Filter';
import SystemCodeTableList from '@/pages/foundation-data-manage/EIMS85102P/components/TableList';
import { systemCodeManagementBreadcrumbs } from '@/pages/foundation-data-manage/EIMS85102P/constants';
import { Alert } from '@/utils/alert';
import { isSubObject } from '@/utils/helpers/format';
import { setLowLevelSystemCode, setSystemCodeDataTree } from '@/utils/helpers/systemCode';

import { ROOT_NAME } from '@/constants/systemCode';
import { PageContentWrapper } from '@/styled/components';
import { CSystemCode } from '@/types/systemCode';

const SystemCodeManagement = () => {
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
    onError: (res) => {
      Alert(res.message || 'Something went wrong', 'Severe');
    },
  });

  const { data: lowLevelSystemCodeData, isFetching: isLowLevelSystemCodeFetching } = useGetLowLevelBusinessSystemCode({
    code: lowLevelCode,
    onSuccess: (res) => {
      if (lowLevelCode === ROOT_NAME) {
        setRootData(res as GetBusinessSystemCodeDataDto);
      }
    },
    onError: (res) => {
      Alert(res.message || 'Something went wrong', 'Severe');
    },
  });

  const {
    refetch: refetchSystemCode,
    data: systemCodeData,
    isFetching: isSystemCodeFetching,
  } = useGetBusinessSystemCode({
    query,
    enabled: !!query.keyword,
    onError: (res) => {
      Alert(res.message || 'Something went wrong', 'Severe');
    },
  });

  const handleSearch = (values: CSystemCode) => {
    setClickedTableIndex(0);
    if (query.keyword && isSubObject(query, values)) {
      refetchSystemCode();
      return;
    }

    setQuery(values as GetBusinessSystemCodeParamsDto);
  };

  const handleRowClick = (row: GetBusinessSystemCodeDataDto) => {
    setLowLevelCode(row.code || '');
  };

  const handleReset = () => {
    setClickedTableIndex(0);

    setLowLevelCode(ROOT_NAME);
    setData({ 1: rootData } as GetBusinessSystemCodeDataDto);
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
    <>
      <Header>
        <PageTitle
          breadcrumbs={systemCodeManagementBreadcrumbs}
          title="시스템코드 관리"
          isShowBackIcon={false}
        />
      </Header>

      <PageContentWrapper>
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
      </PageContentWrapper>
    </>
  );
};

export default SystemCodeManagement;
