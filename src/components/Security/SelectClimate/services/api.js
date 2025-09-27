import request from '@/utils/request';

export async function fetch() {
  return request('operation/v1/climate');
}

export async function fetchClimateRecordLast() {
  return request('operation/v1/climate-record-last');
}
