import request from '@/utils/request';

export async function fetchCategoryTime() {
  return request('categoryTime', {
    method: 'GET',
  });
}
