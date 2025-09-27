import request from '@/utils/request'


/** 
 * @returns {Promise<number|undefined>}
 */
export async function getCurrentClimate() {
  try {
    const records = await request('operation/v1/climate-record-last')

    return _.get(records, '[0].IDClima')
  }
  catch (error) {
    console.error(error)
  }
}

/**
 * 
 * @param {number} id 
 * @returns {Promise<void>}
 */
export async function setCurrentClimate(id) {
  return request('operation/v1/climate-record', {
    method: 'POST',
    params: { ClimaID: id }
  })
}
