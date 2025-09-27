import request from '@/utils/request'

export async function listShapeFiles() {
  return request('/mapLayerList')
}
