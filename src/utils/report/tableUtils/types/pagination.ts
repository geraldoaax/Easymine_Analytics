import { TablePaginationConfig } from "antd";
import { FilterValue, SortOrder, SorterResult, TableCurrentDataSource } from "antd/lib/table/interface";


export type TableFetchListParamsCommon = {
  sortField?: React.Key | readonly React.Key[],
  sortOrder?: SortOrder,
  pagination: TablePaginationConfig,
  filters: TableFilterType,
}

export type TableFilterType = Record<string, FilterValue | null>;

export type TableSorterType = {
  sortField?: React.Key | readonly React.Key[],
  sortOrder?: SortOrder,
};

export type TableChangeFunction<T> = (
  pagination: TablePaginationConfig,
  filters: Record<string, FilterValue | null>,
  sorter: SorterResult<T> | SorterResult<T>[],
  extra: TableCurrentDataSource<T>
) => Promise<void> | void;

export type TableListParamsCommon = {
  page: number,
  perPage: number,
  sortField?: React.Key | readonly React.Key[],
  sortOrder?: SortOrder,
  filters: Record<string, FilterValue | null>,
};

export type ListPaginatedParams = {
  page: number;
  perPage: number;
  filters: Record<string, string[]>;
  sortField?: string;
  sortOrder?: any
};

export type ListPaginatedResponse<T> = {
  data: T[];
  total: number;
};