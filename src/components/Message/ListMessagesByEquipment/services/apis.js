import request from '@/utils/request';

export async function listMessagesByEquipment(params) {
  return request('messages-by-equipment', {
    method: 'GET',
    params,
  });
}
export async function sendMessage(params) {
  return request('message', {
    method: 'POST',
    params,
  });
}

export async function readMessages(params) {
  return request('messageRead', {
    method: 'PUT',
    params,
  });
}
