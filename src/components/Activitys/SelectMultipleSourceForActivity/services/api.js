import request from '@/utils/request'
import { TSourceItem } from './types'

/**
 * 
 * @param {object} params
 * @param {number} params.CentroCustoClassificacaoID
 * @param {number} params.MaterialID
 * @returns {Promise<TSourceItem[]>}
 */
export async function fetch(params) {
  return request('planning/source/v1/index-multi-select', {
    method: 'GET',
    params,
  })
}

/**
 * 
 * @param {object} params
 * @param {number} params.CentroCustoClassificacaoID
 * @param {number} params.SourceSubclassificationID
 * @returns {Promise<TSourceItem[]>}
 */
export async function fetchSourceSubclassification(params) {
  return request('planning/source/v1/index-source-subclassification', {
    method: 'GET',
    params,
  })
}
