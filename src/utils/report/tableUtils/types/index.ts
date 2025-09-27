// import { SearchType } from "../constants";


export type TabColumnsSettingsItem<T extends Record<string, unknown>> = {
  titleId: string;
  name: keyof T;
  type: number;
  width?: number;
  fixed?: "left" | "right";
  filters?: any[];
  onFilter?: (value: any, record: T) => boolean;
  filterIcon?: (filtered: boolean) => JSX.Element;
  sorter?: (a: T, b: T) => number;
  render?: (text: any, record: T) => JSX.Element | string | number | null;
}


export type SearchTextType = string | { min: number, max: number }

export type TableColumnPropsType = {
  dataIndex: string;
  type: number;
  titleID: string;
  searchText: SearchTextType;
  searchedColumn: string;
  handleSearch: (keys: any[], confirm: () => void, dataIndex: string) => void;
  handleReset: (clearFilters: () => void, confirm: () => void) => void;
  onCustomRender?: (text: any, record: any) => JSX.Element;
}


export type FilterPropsType = {
  setSelectedKeys: (keys: any[]) => void;
  selectedKeys: any[];
  confirm: () => void;
  clearFilters: () => void;
}



