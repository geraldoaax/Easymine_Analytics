import request, { getAxios } from '@/utils/request'
const MAP_PREFIX = '/map/v1/'

const SHAPEFILE_URL =
  'http://192.168.1.234:8080/geoserver/cma/wms?service=WMS&version=1.1.0&request=GetMap&layers=cma%3AAtualizacao_Mina_Barreiro_051020_WGS84&bbox=-46.97606855023709%2C-19.680062019129387%2C-46.94026342886202%2C-19.649008576546567&width=768&height=666&srs=EPSG%3A4326&styles=&format=geojson'

export async function getGeojsonShapeFile() {
  return getAxios(SHAPEFILE_URL)
}

export async function getGeojsonSourceDestiny(params) {
  return request(MAP_PREFIX + 'source-destiny-geojson', {
    method: 'GET',
    params,
  })
}

export async function getGeojsonFuelLocals(params) {
  return request(MAP_PREFIX + 'supply-locals-geojson', {
    method: 'GET',
    params,
  })
}

export async function getGeojsonSecurityArea(params) {
  return request(MAP_PREFIX + 'security-area-geojson', {
    method: 'GET',
    params,
  })
}

export async function getGeojsonVirtualFence(params) {
  return request(MAP_PREFIX + 'virtual-fence-geojson', {
    method: 'GET',
    params,
  })
}

export async function getGeojsonDestiny(params) {
  return request(MAP_PREFIX + 'destiny-geojson', {
    method: 'GET',
    params,
  })
}

export async function getGeojsonSource(params) {
  return request(MAP_PREFIX + 'source-geojson', {
    method: 'GET',
    params,
  })
}

export async function getGeojsonHeatmapGeoRef(params) {
  // return heatMapSignal
  return request('configuration/canbus/v1/geojson', {
    method: 'GET',
    params,
  })
}

export async function getGeojsonFreightTerminalArea(params) {
  return request(MAP_PREFIX + 'freight-terminal-area-geojson', {
    method: 'GET',
    params,
  })
}