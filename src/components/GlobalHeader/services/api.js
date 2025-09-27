import request from '@/utils/request'

export async function list() {
  return request('message-count-unread', {
    method: 'GET',
  })
}
export async function verifyToken() {
  return request('verifyToken', {
    method: 'GET',
  })

}
export async function getParameter(params) {
  const {Valor} = await request('params/v1/id', {
    method: 'GET',
    params,
  });
  return Valor;
}

