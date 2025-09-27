import { useReducer } from "react";
import { Keys } from "./constants";
import { Action, State } from "./types";


/**
 * @type {State}
 */
const initialState = {
  searchText: "",
  searchedColumn: "",
  historic: false,
  loading: false,
  pagination: {
    current: 1,
    pageSize: 10,
    total: 0,
  },
  filters: {},
  sorter: {},
};

/**
 * 
 * @param {State} state 
 * @param {Action} action 
 * @returns {State}
 */
function reducer(state, action) {
  switch (action.type) {
    case Keys.SET_SEARCH_TEXT:
      return { ...state, searchText: action.payload };
    case Keys.SET_SEARCHED_COLUMN:
      return { ...state, searchedColumn: action.payload };
    case Keys.SET_HISTORIC:
      return { ...state, historic: action.payload };
    case Keys.SET_LOADING:
      return { ...state, loading: action.payload };
    case Keys.SET_PAGINATION:
      return { ...state, pagination: action.payload };
    case Keys.SET_FILTERS:
      return { ...state, filters: action.payload };
    case Keys.SET_SORTER:
      return { ...state, sorter: action.payload };
    default:
      return state;
  }
}

export const useDataTablePaginated = () => {
  return useReducer(reducer, initialState);
}