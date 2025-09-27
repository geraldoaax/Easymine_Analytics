import { formatMessage } from 'umi';
import { KeysOfNumber, KeysOfString } from '@/types/generics';
import { TabColumnsSettingsItem } from '../types';
import { searchType } from '..';
import { FilterFilled } from '@ant-design/icons';


/**
 * @template T
 * @param {TabColumnsSettingsItem<T>[]} tabColumns 
 * @returns 
 */
export const getDateTypeColumns = (tabColumns) => {

  const columns = tabColumns.filter(item =>
    item.type === searchType.date
    || item.type === searchType.date2
    || item.type === searchType.date3
  )

  return columns.map(({ name }) => name)
}


/**
 * 
 * @param {string[]} textIDs 
 * @param {boolean[]} [values]
 * @returns { { text: string, value: string }[] }
 */
export const createChooseMenu = (textIDs, values) => {
  /**
   * @type {string[]}
   */
  const texts = textIDs.map(id => formatMessage({ id }).toUpperCase())
  const _labels = values || texts

  return texts.map((text, index) => {
    return {
      text: text,
      value: _labels[index],
    }
  })
}

/**
 * @template T
 * @param {KeysOfString<T>} dataIndex
 * @returns {(a: T, b: T) => number}
 */
export const createTextFilter = (
  dataIndex
) => ((a, b) => {
  return String(a[dataIndex]).localeCompare(String(b[dataIndex]));
});


/**
 * 
 * @param {KeysOfNumber<T>} dataIndex
 * @returns {(a: T, b: T) => number}
 */
export const createNumberFilter = (
  dataIndex
) => ((a, b) => {
  return (a[dataIndex]) - (b[dataIndex]);
});

/**
 * 
 * @param {KeysOfNumber<T>} dataIndex 
 * @param {string[]} [textIDs]
 * @param {boolean[]} [values]
 * @returns { filterIcon: (filtered: boolean) => JSX.Element, filters: { text: string, value: string }[], sorter: (a: T, b: T) => number }
 */
export const createBoolFilter = (dataIndex, textIDs, values) => {

  return {
    filters: createChooseMenu(
      textIDs || ['expressions.no', 'expressions.yes'],
      values || ['0', '1']
    ),
    filterIcon: filtered => (
      <FilterFilled style={{ color: filtered ? '#1890ff' : undefined }} />
    ),
    sorter: (a, b) => a[dataIndex] - b[dataIndex],

  }

}