import request from '@/utils/request'

import { postAxios } from '@/utils/request'

export async function Post(params) {
  return postAxios('occurrence-image', params)
}
