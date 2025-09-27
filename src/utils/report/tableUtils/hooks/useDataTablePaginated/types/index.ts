import { TableFilterType, TableSorterType } from '../../../types/pagination';
import { SearchTextType } from '../../../types';
import { Keys } from '../constants';

export type State = {
  searchText: SearchTextType;
  searchedColumn: string;
  historic: boolean;
  loading: boolean;
  pagination: {
    current: number;
    pageSize: number;
    total: number;
  };
  filters: TableFilterType;
  sorter: TableSorterType;
};


export type Action = {
  type: keyof typeof Keys
  payload: any;
};
