import request from '@/utils/request';

export async function fetchOccurrencesType() {
  return request('occurrenceType', {
    method: 'GET',
  });
}
