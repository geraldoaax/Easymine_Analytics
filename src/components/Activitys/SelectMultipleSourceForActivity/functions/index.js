
/**
 * @template T
 * @param {Array<T>} array 
 * @param {keyof T} key 
 * @param {keyof T} subkey 
 * @returns {Array<Record<string,any>>}
 */
export const groupBy = (array, key, subkey) => {
  const obj = array.reduce((result, currentValue) => {
    (result[currentValue[key]] = result[currentValue[key]] || []).push(currentValue[subkey]);
    return result;
  }, {});

  return Object.keys(obj).map((objKey) => ({
    [key]: objKey,
    [subkey]: (obj[objKey].length > 1) ? obj[objKey] : obj[objKey][0]
  }));
}