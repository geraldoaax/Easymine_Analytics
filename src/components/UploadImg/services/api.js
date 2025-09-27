import request from '@/utils/request';

export async function fetch() {
  return request('image', {
    method: 'GET',
    params,
  });
}

export async function Post(params) {
  return request('image', {
    method: 'POST',
    params,
  });
}

export async function fetchImageByRefIDandType(params) {
  return request('image-by-refID-type', {
    method: 'GET',
    params,
  });
}
