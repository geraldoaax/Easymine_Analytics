import request from '@/utils/request'

export async function getSecurityArea() {
  return request('map/v1/security-area-geojson', {
    method: 'GET',
  })
}

export async function codeGeneratorForSource() {
  return request('newID-source', {
    method: 'GET',
  })
}

export async function getGeomFeaturesById(params) {
  return request('geom-features-id', {
    method: 'GET',
    params,
  })
}
export async function updateGeomFeatures(params) {
  return request('geom-features', {
    method: 'PUT',
    params,
  })
}

export async function updateGeomFeaturesInfo(params) {
  return request('geom-features-info', {
    method: 'PUT',
    params,
  })
}

export async function codeGeneratorForDestiny() {
  return request('newID-destiny', {
    method: 'GET',
  })
}

export async function codeGeneratorForSecurityArea() {
  return request('security-areas-idGenerator', {
    method: 'GET',
  })
}
export async function codeGeneratorForGeomFeatures() {
  return request('generateId-geom-features', {
    method: 'GET',
  })
}
export async function codeGeneratorForSupplyLocals() {
  return request('supply-locals-idGenerator', {
    method: 'GET',
  })
}

export async function getClimate() {
  return request('climate', {
    method: 'GET',
  })
}

export async function createSource(params) {
  return request('source-map', {
    method: 'POST',
    params,
  })
}

export async function createDestiny(params) {
  return request('destiny-map', {
    method: 'POST',
    params,
  })
}

export async function createSecurityArea(params) {
  return request('security-areas', {
    method: 'POST',
    params,
  })
}

export async function updateSecurityArea(params) {
  return request('security-areas-feature', {
    method: 'PUT',
    params,
  })
}

export async function createGeomFeature(params) {
  return request('geom-features', {
    method: 'POST',
    params,
  })
}

export async function createSupplyLocals(params) {
  return request('supply-locals', {
    method: 'POST',
    params,
  })
}

export async function checkIntersection(params) {
  return request('check-geom-intersection', {
    method: 'GET',
    params,
  })
}

export async function getEquipments() {
  return request('api/v1/geo-process/position')
}

export async function listEquipments() {
  return request('equipment-message-count-unread', {
    method: 'GET',
  })
}

export async function listEquipmentsType() {
  return request('equipmentsType', {
    method: 'GET',
  })
}

export async function listVirtualFences() {
  return request('api/v1/geo-process/virtual-fences', {
    method: 'GET',
  })
}

export async function updateVirtualFences(params) {
  return request('api/v1/geo-process/virtual-fences', {
    method: 'PUT',
    params,
  })
}
