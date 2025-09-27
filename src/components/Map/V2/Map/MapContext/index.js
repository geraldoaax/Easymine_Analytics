import { useInitialViewport } from '@/Hooks/useInitialViewport'
import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react'
import { WebMercatorViewport } from 'react-map-gl'
import { mapStyles } from '../Constants'
import { usePersistState } from '@/Hooks/usePersistState'
import { EventListener } from '@/utils/EventListener'

export const MapContext = createContext()

const initialStyleKey = '0'
const initialLayerKey = '0'
const initialShapeKey = '0'

const mapEventListeners = new EventListener()

export const MapProvider = ({ children, equipments, persistKey = 'Map' }) => {
  const mapRef = useRef(null)
  const initialViewport = useInitialViewport()
  const [viewport, setViewport] = useState({
    latitude: 0,
    longitude: 0,
    zoom: 13.5,
    bearing: 0,
    pitch: 0,
  })
  const [mapStyle, setMapStyle] = usePersistState(persistKey + '.Style.selected', {
    layer: mapStyles[initialStyleKey],
    key: initialStyleKey,
  })
  const [mapLayer, setMapLayer] = usePersistState(
    persistKey + '.Layer.selected',
    initialLayerKey
  )
  const [mapShapes, setMapShapes] = usePersistState(
    persistKey + '.Shapes.selected',
    initialShapeKey
  )

  const [isFullScreen, setIsFullScreen] = useState(false)
  const [isPopupVisible, setIsPopupVisible] = useState(false)
  const [isLoadingShape, setIsLoadingShape] = useState(false)

  const showPopup = () => setIsPopupVisible(true)
  const hidePopup = () => setIsPopupVisible(false)

  const updateMapStyle = styleUrl => setMapStyle(styleUrl)
  const updateMapLayer = layerKey => setMapLayer(layerKey)
  const updateMapShapes = shapeKey => setMapShapes(shapeKey)
  const resetViewport = () => setViewport(initialViewport)

  const hasLayer = layerId => {
    if (typeof layerId !== 'string') return false

    const map = mapRef.current?.getMap()

    if (!map) return false

    const layers = map?.style?._order || []
    return layers.includes(layerId)
  }

  const focusOnPosition = ({ latitude, longitude, zoom = 18 }) => {
    const newViewport = new WebMercatorViewport({
      width: window.innerWidth,
      height: window.innerHeight,
    }).fitBounds(
      [
        [longitude, latitude],
        [longitude, latitude],
      ],
      {
        padding: 20,
      }
    )
    updateViewport({
      ...newViewport,
      transitionDuration: 1000,
      zoom,
    })
  }

  useEffect(() => {
    setViewport(initialViewport)
    // focusOnPosition({
    //   latitude: -15.55562406953957,
    //   longitude: -47.872473604986084,
    //   zoom: 13.5,
    // })
  }, [initialViewport])

  const updateViewport = viewport => setViewport(viewport)

  return (
    <MapContext.Provider
      value={{
        viewport,
        updateViewport,
        focusOnPosition,
        resetViewport,
        hasLayer,
        mapRef,
        equipments: equipments || [],
        mapStyle,
        updateMapStyle,
        mapLayer,
        updateMapLayer,
        mapShapes,
        updateMapShapes,
        isFullScreen,
        setIsFullScreen,
        isPopupVisible,
        isLoadingShape,
        setIsLoadingShape,
        showPopup,
        hidePopup,
        mapEventListeners,
        persistKey,
      }}
    >
      {children}
    </MapContext.Provider>
  )
}

export const useViewMap = () => useContext(MapContext)
