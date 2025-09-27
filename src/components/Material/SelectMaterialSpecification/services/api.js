import request from '@/utils/request';

export async function fetchMaterialSpecification() {
  return request('material-specification', {
    method: 'GET',
  });
}
