import request from '@/utils/request';

export async function fetch() {
  return request('validity-of-shifts');
}
