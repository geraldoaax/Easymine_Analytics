import request from '@/utils/request';

export async function fetchOperationTerms() {
  return request('validity-of-shifts', {
    method: 'GET',
  });
}
