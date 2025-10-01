import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import queryString from 'query-string';

import { UserPageQuerySortTypeEnum } from '@/apis/generated/data-contracts';
import { formatPageSize, formatSearchParam } from '@/utils/helpers/format';

import { rowsPerPageDefault, rowsPerPageOptionsDefault, SortDirectionTypes } from '@/constants/table';
import { IPlainObject } from '@/types/common';
import { ITableConfig } from '@/types/tableView';
import { Modify } from '@/types/utils';

type IInputProperties = {
  pageNumber?: number | string;
  pageSize?: number | string;
  sortKey?: string;
  sortType?: string;
};

type TFilterDefault<TQueryParam> = Pick<TQueryParam, keyof TQueryParam> &
  Pick<IInputProperties, keyof IInputProperties>;

type UseTableProps<TQueryParam = void> = {
  filterDefault?: TFilterDefault<TQueryParam>;
  onEnableApi: () => void;
};

export type IUseTableResult<TQueryParam> = {
  tableConfig: Modify<
    ITableConfig,
    {
      totalCount?: number;
    }
  >;
  queryParam: TQueryParam;
  onChangeSearchParams: (data: IPlainObject) => void;
};

const useSearchParamTable = <TQueryParam extends IPlainObject>({
  filterDefault = {} as TFilterDefault<TQueryParam>,
  onEnableApi,
}: UseTableProps<TQueryParam>): IUseTableResult<TFilterDefault<TQueryParam>> => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [queryData, setQueryData] = useState<IPlainObject>();
  const [isFirstTime, setIsFirstTime] = useState<boolean>(true);

  const tableParams = useMemo(() => {
    const queryObjectData = queryString.parse(searchParams.toString());

    const result = formatSearchParam(
      {
        ...(isFirstTime ? filterDefault : {}),
        ...queryObjectData,
        sortKey: String(queryObjectData?.sortKey || filterDefault?.sortKey) || '',
        pageNumber: queryObjectData?.pageNumber ? Number(queryObjectData?.pageNumber) : 1,
        pageSize: queryObjectData?.pageSize ? Number(queryObjectData?.pageSize) : rowsPerPageDefault,
        sortType:
          String(queryObjectData?.sortType).toUpperCase() === UserPageQuerySortTypeEnum.ASC
            ? UserPageQuerySortTypeEnum.ASC
            : String(queryObjectData?.sortType).toUpperCase() === UserPageQuerySortTypeEnum.DESC
            ? UserPageQuerySortTypeEnum.DESC
            : queryObjectData?.sortType || UserPageQuerySortTypeEnum.DESC,
      },
      filterDefault
    );

    setIsFirstTime(false);

    const isWrongInputSortType =
      String(queryObjectData?.sortType).toUpperCase() !== UserPageQuerySortTypeEnum.ASC &&
      String(queryObjectData?.sortType).toUpperCase() !== UserPageQuerySortTypeEnum.DESC;

    const isWrongPageSize =
      queryObjectData?.pageSize && !rowsPerPageOptionsDefault.includes(Number(queryObjectData?.pageSize));

    if (isWrongPageSize || isWrongInputSortType) {
      setSearchParams(
        queryString.stringify({
          ...result,
          ...(isWrongPageSize ? { pageSize: rowsPerPageOptionsDefault[0] } : {}),
          ...(isWrongInputSortType ? { sortType: UserPageQuerySortTypeEnum.DESC } : {}),
        })
      );
    }

    return result;
  }, [searchParams]);

  const onChangeSearchParams = (data: IPlainObject) => {
    const params = { ...tableParams, ...data };

    if (queryString.stringify({ ...queryData }) !== queryString.stringify({ ...params })) {
      setQueryData(params);
    }
  };

  useEffect(() => {
    if (queryData) {
      setSearchParams(queryString.stringify({ ...queryData }));
      onEnableApi();
    }
  }, [queryData]);

  return {
    onChangeSearchParams,
    tableConfig: {
      rowsPerPageOptions: rowsPerPageOptionsDefault,
      currentPage: Number(tableParams?.pageNumber || 1) - 1,
      rowsPerPage: formatPageSize(Number(tableParams?.pageSize)),
      sortBy: {
        direction:
          tableParams?.sortType?.toUpperCase() === UserPageQuerySortTypeEnum.ASC
            ? SortDirectionTypes.ASC
            : SortDirectionTypes.DESC,
        field: tableParams?.sortKey || '',
      },
    },
    queryParam: tableParams as TFilterDefault<TQueryParam>,
  };
};

export default useSearchParamTable;
