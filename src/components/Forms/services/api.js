import request from '@/utils/request';

export async function getClimate() {
  return request('operation/v1/climate');
}
