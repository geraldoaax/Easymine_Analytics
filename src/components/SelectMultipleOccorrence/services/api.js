import request from '@/utils/request'
import { TOccurrence } from '@/types/Occurrence.ts'

/**
 * 
 * @returns {Promise<TOccurrence[]>}
 */
export async function fetch() {
  return request('equipment-occurrences-active', {
    method: 'GET',
  })
}
