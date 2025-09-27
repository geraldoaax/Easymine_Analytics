import request from '@/utils/request';

export async function fetchActiveActivities() {
  return request('activities-active', {
    method: 'GET',
  });
}
