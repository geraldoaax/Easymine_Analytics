import request from '@/utils/request';
import { ListParams, ListResponse } from './types/list.dto';


/**
 * 
 * @param {ListParams} params 
 * @returns {Promise<ListResponse[]>}
 */
export async function list(params) {
  return request('historic', {
    method: 'GET',
    params,
  });
}
