import request from '@/utils/request';

export async function fetchPermissionsID() {
  return request('permissionsID', {
    method: 'GET',
  });
}
