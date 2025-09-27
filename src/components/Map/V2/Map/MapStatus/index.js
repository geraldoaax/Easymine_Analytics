import { MapNoData } from './MapNoData'
import { MapError } from './MapError'
import { MapLoading } from './MapLoading'

export const MapStatus = {
  Empty: MapNoData,
  Error: MapError,
  Loading: MapLoading,
}
