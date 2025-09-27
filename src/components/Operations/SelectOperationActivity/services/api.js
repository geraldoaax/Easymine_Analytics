import request from '@/utils/request';

export async function fetchActivitiesActiveOrParalyzed() {
  return request('activities', {
    method: 'GET',
    params: { page: 1, perPage: 1000 },
  });
}
