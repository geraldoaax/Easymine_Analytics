import request from '@/utils/request'
import { postAxios } from '@/utils/request'
import { TSourceItem } from '@/components/Activitys/SelectSourceForActivity/services/types'

export async function AddActivity(params) {

  return postAxios('activity', params)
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

/**
 * 
 * @param {object} params
 * @param {number} params.CentroCustoClassificacaoID
 * @param {number} params.MaterialID
 * @returns {Promise<TSourceItem[]>}
 */
export async function fetchSources(params) {
  return request('planning/source/v1/index', {
    method: 'GET',
    params,
  })
}