// #region import do react, antd, dva e umi
import MapContextProvider, { MapContext } from '@/components/Map/Context'
import Metadata from '@/components/Map/Polygon/metadata'
import React, { useContext, useEffect, useRef, useState } from 'react'
import Dimensions from 'react-dimensions'
import MapGL, { FlyToInterpolator, ScaleControl } from 'react-map-gl'
// import ControlPanel from '@/components/Map/ControlPanel';'
import style from './Styles'

const TOKEN =
  'pk.eyJ1IjoiYnJ1bm9nb25uY2FsdmVzIiwiYSI6ImNqa3R3cGU1MzAwc2kzcHFrcGRlYmc0NXAifQ.LoA3kbY8I5BEbqr9kOGyWA'

function getCursor({ isHovering, isDragging }) {
  // eslint-disable-next-line no-nested-ternary
  return isDragging ? 'grabbing' : isHovering ? 'pointer' : 'default'
}

const Map = props => {
  const { json, setJson } = useContext(MapContext)

  const {
    lat,
    lng,
    containerWidth,
    containerHeight,
    children,
    equipments,
    reset,
    mapType,
    zoom,
  } = props

  const [mapViewport, setMapViewport] = useState({
    latitude: props.lat,
    longitude: props.lng,
    zoom: 15.3,
    bearing: 0,
    pitch: 0,
  })

  const [lngLat, setLngLat] = useState([])
  const [visibleMetadata, setVisibleMetadata] = useState(false)
  const [visibleStyle, setVisibleStyle] = useState(false)
  const [visibleWms, setVisibleWms] = useState(false)
  const [visibleSearcher, setVisibleSearcher] = useState(false)
  const [valueMapStyle, setValueMapStyle] = useState('satellite-v9')
  const [showPopup, setShowPopup] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(null)

  const [scale, setScale] = useState(2.4)

  const [mineJson, setMineJson] = useState(null)

  const [features, setFeatures] = useState([])
  const [popupData, setPopupData] = useState({
    Data: null,
    Velocidade: null,
    Operador: null,
  })

  const map = useRef()

  useEffect(() => {
    updateLatLng(lat, lng, mapViewport)
  }, [lat, lng])

  const handleClick = id => {
    console.log(id)
  }

  const updateLatLng = (lat, lng, viewport) => {
    const newData = viewport
    newData.latitude = lat
    newData.longitude = lng

    try {
      setMapViewport({ ...viewport, newData })
    } catch (error) {}
  }

  const toggleDrawerStyle = () => {
    // eslint-disable-next-line react/no-access-state-in-setstate
    const value = !visibleStyle

    setVisibleStyle(value)
  }

  const toggleDrawerMetadata = value => {
    setVisibleMetadata(value)
  }

  const toggleDrawerWms = () => {
    // eslint-disable-next-line react/no-access-state-in-setstate
    const value = !visibleWms

    setVisibleWms(value)
  }

  const toggleDrawerSearchEquipment = () => {
    // eslint-disable-next-line react/no-access-state-in-setstate
    const value = !visibleSearcher
    setVisibleSearcher(value)
  }

  const onViewportChange = viewport => {
    setMapViewport({ ...viewport, ...viewport })
    // eslint-disable-next-line react/no-access-state-in-setstate
  }
  const goToViewport = ({ longitude, latitude }) => {
    onViewportChange({
      longitude,
      latitude,
      zoom: 20,
      transitionInterpolator: new FlyToInterpolator({ speed: 1.2 }),
      transitionDuration: 'auto',
    })
  }

  const handleMouseMove = e => {
    setLngLat(e.lngLat)
  }

  const setSelectedMarker = index => {
    setSelectedIndex(index)
  }

  const closePopup = () => {
    setSelectedMarker(null)
  }

  const openPopup = index => {
    setSelectedMarker(index)
  }

  return (
    <>
      <MapContextProvider>
        <MapGL
          {...mapViewport}
          attributionControl
          getCursor={getCursor}
          onMouseMove={handleMouseMove}
          height={containerHeight}
          mapboxApiAccessToken={TOKEN}
          mapStyle={`mapbox://styles/mapbox/${valueMapStyle || 'satellite-v9'}`}
          initialViewState={{
            longitude: -100,
            latitude: 40,
            zoom: 3.5,
          }}
          onViewportChange={viewport => {
            setMapViewport({
              ...viewport,
            })
          }}
          ref={map}
          width={containerWidth}
          onLoad={map => {}}
          onZoom={() => {}}
        >
          {children}

          {/** CONTROL */}

          <div style={style.scaleControlStyle}>
            <ScaleControl />
          </div>
        </MapGL>
        <Metadata
          lngLat={lngLat}
          visible={visibleMetadata}
          close={toggleDrawerMetadata}
        />
      </MapContextProvider>
    </>
  )
}

const DimensionedMap = Dimensions()(Map)
export default DimensionedMap
