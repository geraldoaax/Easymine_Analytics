

import {
  TableFetchListParamsCommon, TableFilterType, ListPaginatedResponse, TableListParamsCommon
} from '@/utils/report/tableUtils/types'

import { useDataTablePaginated } from "@/utils/report/tableUtils/hooks/useDataTablePaginated";
import { useState } from "react";
import { getDefaultDateTimeFormat } from "../../index";
import _ from "lodash";
import moment from "moment";
import { TUseState } from '@/types'

/**
 * import { FilterValue, SorterResult, TablePaginationConfig } from "antd/lib/table/interface.d.ts";
 * @typedef {import('antd/lib/table/interface').FilterValue} FilterValue
 * @typedef {import('antd/lib/table/interface').SorterResult} SorterResult
 * @typedef {import('antd/lib/table/interface').TablePaginationConfig} TablePaginationConfig
 */

/**
 * @template ItemType
 * @template TabColumnsMapType
 * @template ListCustomParams
 * 
 * 
 * @param {(params: TableListParamsCommon & ListCustomParams) => Promise<ListPaginatedResponse<ItemType>>} list 
 * @param {(item: ItemType) => TabColumnsMapType} tabColumnsMap 
 * @param {string[]} DateTypeColumns 
 * @param {ListCustomParams} customParams 
 * @returns 
 */
export function useDataTablePage(
  list,
  tabColumnsMap,
  DateTypeColumns,
  customParams
) {

  const [state, dispatch] = useDataTablePaginated();
  /**
   * @type {TUseState<TabColumnsMapType[]>}
   */
  const [data, setData] = useState([]);

  /**
   * 
   * @param {FilterValue|null} date 
   * @returns {FilterValue|null}
   */
  const fixFilterDateTime = (date) => {
    if (!date) return null;
    if (date.length === 0) return null;

    if (!Array.isArray(date) || date.length === 0) return null;

    const value = date[0];

    if (
      typeof value.startDate === "string" &&
      typeof value.endDate === "string"
    ) {
      const { startDate, endDate } = value

      const start = moment(startDate, getDefaultDateTimeFormat()).format(
        "YYYYMMDD HH:mm:ss"
      );
      const end = moment(endDate, getDefaultDateTimeFormat()).format(
        "YYYYMMDD HH:mm:ss"
      );


      return [{ startDate: start, endDate: end }]
    }

    return null;
  };


  /**
   * 
   * @param {ItemType[]} data 
   */
  async function loadData(data) {
    const formatedData = data ? data.map(tabColumnsMap) : [];

    setTimeout(() => {
      setData(formatedData);
    }, 100);
  }


  /**
   * 
   * @param {TableFetchListParamsCommon} params 
   * @param {ListCustomParams} customParams 
   * @returns 
   */
  const fetchList = async (params, customParams) => {
    const { current, pageSize } = params.pagination;
    /**
     * @type {TableFilterType}
     */
    let filters = _.cloneDeep(params.filters);
    const sortField = params.sortField;
    const sortOrder = params.sortOrder;
    // loadData([]);

    DateTypeColumns.forEach((name) => {
      if (filters && filters[name]) {
        filters[name] = fixFilterDateTime(filters[name]);
      }
    });

    const result = await list({
      page: current || 1,
      perPage: pageSize || 10,
      filters,
      sortField,
      sortOrder,
      ...customParams
    });

    return result;
  };


  /**
   * 
   * @param {ListPaginatedResponse<ItemType>} result 
   * @param {TableFetchListParamsCommon} params 
   * @returns 
   */
  const processResult = (result, params) => {

    if (!result) {
      console.log("result is null");
      loadData([]);
      return;
    }

    const { data, total } = result;

    if (!_.isArray(data)) {
      console.log("data is not an array", result);
      loadData([]);
      return;
    }

    if (isNaN(total)) {
      console.log("total is not a number", total);
      loadData([]);
      return;
    }

    if (total != 0) {
      const totalData = total;
      loadData(data);

      dispatch({
        type: "SET_PAGINATION",
        payload: { ...params.pagination, total: totalData || 200 },
      });
    } else {
      loadData([]);
      dispatch({
        type: "SET_PAGINATION",
        payload: { ...params.pagination, total: 0 },
      });
    }
    dispatch({ type: "SET_HISTORIC", payload: !state.historic });
  }


  const refreshData = async () => {
    /**
     * @type {TableFetchListParamsCommon}
     */
    const params = {
      pagination: state.pagination,
      filters: state.filters,
      sortField: state.sorter.sortField,
      sortOrder: state.sorter.sortOrder
    };

    await internalFetch(params)

  }

  /**
   * 
   * @param {TableFetchListParamsCommon} params 
   */
  const internalFetch = async (params) => {
    try {
      dispatch({ type: "SET_LOADING", payload: true });
      const result = await fetchList(params, customParams);
      processResult(result, params);
    } catch (error) {
      console.log("refreshData.error", error);
      loadData([]);
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  }


  /**
   * 
   * @param {TablePaginationConfig} pagination 
   * @param {Record<string, FilterValue | null>} filters 
   * @param {SorterResult<TabColumnsMapType> | SorterResult<TabColumnsMapType>[]} sorter 
   */
  const updateFilters = (pagination,
    filters,
    sorter) => {

    dispatch({ type: "SET_FILTERS", payload: filters });

    const sortOrder = Array.isArray(sorter) ? sorter[0]?.order : sorter.order;
    const sortField = Array.isArray(sorter) ? sorter[0]?.field : sorter.field;

    dispatch({ type: "SET_SORTER", payload: { sortOrder, sortField } });

    dispatch({ type: "SET_PAGINATION", payload: pagination });

    internalFetch({ pagination, filters, sortField, sortOrder });

  }

  /**
   * 
   * @param {string} searchedText 
   * @param {string} searchedColumn 
   */
  const updateSearch = (searchedText, searchedColumn) => {
    dispatch({ type: "SET_SEARCH_TEXT", payload: searchedText });
    dispatch({ type: "SET_SEARCHED_COLUMN", payload: searchedColumn });
  }


  return {
    data,
    loading: state.loading,
    pagination: state.pagination,
    filters: state.filters,
    sorter: state.sorter,
    refreshData,
    updateFilters,
    updateSearch,
    search: {
      searchText: state.searchText,
      searchedColumn: state.searchedColumn
    }
  }

};