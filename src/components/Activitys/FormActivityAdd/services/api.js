import request from '@/utils/request'

export async function AddActivity(params) {
  return request('activity', {
    method: 'POST',
    params,
  })
}

export async function getCenterCostServiceIDs() {
  return request('params/v1/id', {
    method: 'GET',
    params: {
      ParametroID: 84,
    },
  })
}


/**
 * @param {number} EquipamentoID
 * @returns {Promise<number[]>}
 */
export async function getSources(EquipamentoID) {
  return request('activity-sources', {
    method: 'GET',
    params: {
      EquipamentoID,
    }
  })
}