// #region import do react, antd, dva e umi
import React, {
  PureComponent,
  useEffect,
  useContext,
  useState,
  useRef,
} from 'react'
import Dimensions from 'react-dimensions'
import MapGL, {
  Source,
  Layer,
  ScaleControl,
  NavigationControl,
  FullscreenControl,
  FlyToInterpolator,
  mapboxgl,
  Popup,
  Marker,
  LinearInterpolator,
  WebMercatorViewport,
} from 'react-map-gl'
import { Drawer, Button, Tooltip } from 'antd'
import {
  BlockOutlined,
  BgColorsOutlined,
  SearchOutlined,
  ConsoleSqlOutlined,
} from '@ant-design/icons'
import bbox from '@turf/bbox'

// #endregion

// #region import components locais
import Styles from '@/components/Map/Styles'
import Wms from '@/components/Map/Wms'
import Polygon from '@/components/Map/Polygon'
import MapContextProvider from '@/components/Map/Context'
import Metadata from '@/components/Map/Polygon/metadata'
// import ControlPanel from '@/components/Map/ControlPanel';'
import style from './style'
// #endregion

import SearchEquipment from '@/components/Map/SearchEquipment/index'
import * as turf from '@turf/helpers'
import center from '@turf/center'

import arrow from './arrow2.png'
import { BackgroundColor } from '@umijs/deps/compiled/chalk'
import _ from 'lodash'
//import Modal from 'antd/lib/modal/Modal'
import { ModalVirtualFence } from './ModalVirtualFences'
import { GeoContext } from '@/pages/Operation/controls/GeoProcess/contexts/GeoContext'
import { mapStyles } from './V2/Map/Constants'
var incrementTimerId = 0

const TOKEN =
  'pk.eyJ1IjoiYnJ1bm9nb25uY2FsdmVzIiwiYSI6ImNqa3R3cGU1MzAwc2kzcHFrcGRlYmc0NXAifQ.LoA3kbY8I5BEbqr9kOGyWA'

function getCursor({ isHovering, isDragging }) {
  // eslint-disable-next-line no-nested-ternary
  return isDragging ? 'grabbing' : isHovering ? 'pointer' : 'default'
}

const Map = props => {
  const appcontext = useContext(GeoContext)
  const globalReset = appcontext ? appcontext.globalReset : false

  const {
    lat,
    lng,
    containerWidth,
    containerHeight,
    children,
    equipments: externalEquipments,
    reset,
    mapType,
    resetAnimation = false,
    incrementTimeMs = null,
    onAnimationProgress = null,
    onAnimationFinished = null,
    searchEquipmentsVisible = false,
    origem,
    destino,
    emptyLayer,
  } = props

  const [mapViewport, setMapViewport] = useState({
    latitude: props.lat,
    longitude: props.lng,
    zoom: 13.5629136513429794,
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
  const [selectedGeomFeaturesID, setSelectedGeomFeaturesID] = useState(null)
  const [scale, setScale] = useState(2.4)
  const [equipments, setEquipments] = useState([])
  const [positionIndex, setPositionIndex] = useState(0)

  const [mineJson, setMineJson] = useState(null)

  const [features, setFeatures] = useState([])
  const [popupData, setPopupData] = useState({
    Data: null,
    Velocidade: null,
    Operador: null,
  })

  const [pointGeoJson, setPointGeoJson] = useState({
    type: 'geojson',

    data: {
      type: 'FeatureCollection',
      features: [],
    },
  })

  const [pointLoadingJson, setPointLoadingJson] = useState({
    type: 'geojson',

    data: {
      type: 'FeatureCollection',
      features: [],
    },
  })

  const [pointTippingJson, setPointTippingJson] = useState({
    type: 'geojson',

    data: {
      type: 'FeatureCollection',
      features: [],
    },
  })

  let arrowGeoJson = {
    type: 'FeatureCollection',
    features: [
      {
        type: 'Feature',
        geometry: {
          type: 'LineString',
          coordinates: [],
        },
      },
    ],
  }

  const map = useRef()

  const resetAll = () => {
    setPositionIndex(0)
    resetMap()
  }

  const resetMap = () => {
    try {
      const newMap = map.current.getMap()
      newMap.removeLayer('arrowId')
      newMap.removeLayer('line-animation')
      newMap.removeLayer('pointsSource')
      newMap.removeLayer('pointLoading')
      newMap.removeLayer('pointTipping')
      newMap.removeSource('arrowSource')
      newMap.removeSource('pointsSource')
      newMap.removeSource('pointLoading')
      newMap.removeSource('pointTipping')

      setPointGeoJson({
        type: 'geojson',
        data: {
          type: 'FeatureCollection',
          features: [],
        },
      })

      setPointLoadingJson({
        type: 'geojson',
        data: {
          type: 'FeatureCollection',
          features: [],
        },
      })

      setPointTippingJson({
        type: 'geojson',
        data: {
          type: 'FeatureCollection',
          features: [],
        },
      })
    } catch (error) {
      // console.log('resetAll.error', error)
    }
  }

  //#region Use Effect to reset the "Rastro" data
  useEffect(() => {
    if (reset) {
      resetAll()
    }
  }, [reset])
  //#endregion

  //#region Use Effect to set the features into PointGeojson
  useEffect(() => {
    const newMap = map.current.getMap()

    setPointGeoJson({
      type: 'geojson',
      data: {
        type: 'FeatureCollection',
        features: features,
      },
    })
  }, [features])
  //#endregion

  // useEffect(() => {
  //   const newMap = map.current.getMap()

  //   setPointLoadingJson({
  //     type: 'geojson',
  //     data: {
  //       type: 'FeatureCollection',
  //       features: features,
  //     },
  //   })

  //   setPointTippingJson({
  //     type: 'geojson',
  //     data: {
  //       type: 'FeatureCollection',
  //       features: features,
  //     },
  //   })
  // }, [origem, destino, features])

  useEffect(() => {
    updateLatLng(lat, lng, mapViewport)
  }, [lat, lng])

  const handleAnimationProgress = progress => {
    const maxProgress = (externalEquipments || []).length - 1
    const currentProgress = Math.min(
      Math.max(Math.round((100 * progress) / (maxProgress + 0.00000001)), 0),
      100
    )

    if (typeof onAnimationProgress === 'function') {
      onAnimationProgress(currentProgress)
    }
  }

  const handleAnimationFinished = () => {
    if (typeof onAnimationFinished === 'function') {
      onAnimationFinished()
    }
  }

  const nextIncrement = index => {
    const data = externalEquipments || []
    const equips = data.slice(0, index + 1)

    if (data.length <= index) {
      handleAnimationFinished()
      clearInterval(incrementTimerId)
      return index
    }

    handleAnimationProgress(index)
    setEquipments(equips)
    return index + 1
  }

  const handleIncrement = () => {
    setPositionIndex(prev => {
      return nextIncrement(prev)
    })
  }

  const createIncrementTimer = () => {
    clearInterval(incrementTimerId)
    if (!incrementTimeMs) return setEquipments(externalEquipments)
    incrementTimerId = setInterval(() => {
      handleIncrement()
    }, Math.max(incrementTimeMs, 50))
  }

  const startAnimation = () => {
    // console.log('startAnimation')
    setPositionIndex(0)
    createIncrementTimer()
    return () => clearInterval(incrementTimerId)
  }

  useEffect(() => {
    return startAnimation()
  }, [externalEquipments, resetAnimation])

  useEffect(() => {
    createIncrementTimer()
    return () => clearInterval(incrementTimerId)
  }, [incrementTimeMs])

  //#region Useeffect to feed the Geojsons
  useEffect(() => {
    try {
      resetMap()
      if (map && (equipments || []).length > 0) {
        const newMap = map.current.getMap()
        // //#region Arrow geojson
        equipments.forEach(e => {
          if (Math.abs(e.LONGITUDE) > 30)
            arrowGeoJson.features[0].geometry.coordinates.push([
              e.LONGITUDE,
              e.LATITUDE,
            ])
          else
            arrowGeoJson.features[0].geometry.coordinates.push([
              e.LATITUDE,
              e.LONGITUDE,
            ])
        })

        // addArrowSource(arrowGeoJson, newMap)
        newMap.addSource('arrowSource', {
          type: 'geojson',
          data: arrowGeoJson,
        })

        const url = arrow

        newMap.loadImage(url, (err, image) => {
          if (err) {
            console.log('loadImage.error', err)
            return
          }

          newMap.addImage('arrow', image)

          newMap.addLayer({
            id: 'arrowId',
            type: 'symbol',
            source: 'arrowSource',
            layout: {
              'symbol-placement': 'line',
              'symbol-spacing': 30,
              'icon-allow-overlap': true,
              'icon-ignore-placement': true,
              'icon-image': 'arrow',
              'icon-size': 1.5,
              visibility: 'visible',
            },
          })
        })

        newMap.addLayer({
          id: 'line-animation',
          type: 'line',
          source: 'arrowSource',
          layout: {
            'line-cap': 'round',
            'line-join': 'round',
          },
          paint: {
            'line-color': '#99f2ee',
            'line-width': {
              base: 2.5,
              stops: [
                [1, 0.5],
                [8, 3],
                [15, 6],
                [22, 8],
              ],
            },
          },
        })
        //#endregion Arrows

        console.log({ origem })
        if (origem) {
          // if (equipments.length > 0) {
          const LoadingCoords = [origem.latitude, origem.longitude]
          const TippingCoords = [destino.latitude, destino.longitude]

          pointLoadingJson.data.features.push({
            type: 'Feature',
            properties: {
              description: 'Origem',
            },

            geometry: {
              type: 'Point',
              coordinates: LoadingCoords,
            },
          })
          pointTippingJson.data.features.push({
            type: 'Feature',
            properties: {
              description: 'Destino',
            },

            geometry: {
              type: 'Point',
              coordinates: TippingCoords,
            },
          })
          // }

          newMap.addSource('pointLoading', {
            type: 'geojson',
            data: pointLoadingJson.data,
          })

          newMap.addSource('pointTipping', {
            type: 'geojson',
            data: pointTippingJson.data,
          })

          newMap.addLayer({
            id: 'pointLoading',
            type: 'circle',
            source: 'pointLoading',
            paint: {
              'circle-radius': 6,
              'circle-color': '#F00',
            },
            layout: {
              visibility: 'visible',
            },
          })

          newMap.addLayer({
            id: 'pointTipping',
            type: 'circle',
            source: 'pointTipping',
            paint: {
              'circle-radius': 6,
              'circle-color': '#0F0',
            },
            layout: {
              visibility: 'visible',
            },
          })
        }
        //#region Points Geojson
        let canPlotPoint = mapType !== 'Map-LoadAndTipping'
        //pointGeoJson.data.features = []
        for (let i = 0; i < equipments.length; i++) {
          const e = equipments[i]
          if (Math.abs(e.LONGITUDE) > 30) {
            pointGeoJson.data.features.push({
              type: 'Feature',
              properties: {
                Velocidade: e.VELOCIDADE,
                Data: e.DATA,
                Operador: e.OPERADOR,
                OcorrenciaTipo: e.OCORRENCIATIPO,
                Frente: e.FRENTE,
              },

              geometry: {
                type: canPlotPoint ? 'Point' : 'None',
                coordinates: [e.LONGITUDE, e.LATITUDE],
              },
            })
          } else {
            pointGeoJson.data.features.push({
              type: 'Feature',
              properties: {
                Velocidade: e.VELOCIDADE,
                Data: e.DATA,
                Operador: e.OPERADOR,
                OcorrenciaTipo: e.OCORRENCIATIPO,
                Frente: e.FRENTE,
              },

              geometry: {
                type: canPlotPoint ? 'Point' : 'None',
                coordinates: [e.LATITUDE, e.LONGITUDE],
              },
            })
          }
        }

        newMap.addSource('pointsSource', {
          type: 'geojson',
          data: pointGeoJson.data,
        })

        newMap.addLayer({
          id: 'pointsSource',
          type: 'circle',
          source: 'pointsSource',
          paint: {
            'circle-radius': 6,
            'circle-color': '#ffffff',
          },
        })

        updateLatLng(equipments[0].LATITUDE, equipments[0].LONGITUDE)
        //#endregion Points Geojson
      }
    } catch (error) {
      console.log('Map.error', error)
    }
  }, [equipments])

  const handleClick = id => {
    setSelectedGeomFeaturesID(id)
  }

  const updateLatLng = (lat, lng, exviewport) => {
    const viewport = { ...mapViewport, ...exviewport }

    const latitude = lat
    const longitude = lng
    const newData = { ...viewport, latitude, longitude }

    try {
      setMapViewport({ ...newData })
    } catch (error) {
      console.log('updateLatLng.error', error)
    }
  }

  const handleReset = () => {
    setMapViewport({
      latitude: props.lat,
      longitude: props.lng,
      zoom: 13.5629136513429794,
      bearing: 0,
      pitch: 0,
    })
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

  const CustomMarker = ({ index, marker, openPopup }) => {
    return (
      <Marker longitude={marker.longitude} latitude={marker.latitude}>
        <div className="marker" onClick={() => openPopup(index)}>
          <span>
            <b>{index + 1}</b>
          </span>
        </div>
      </Marker>
    )
  }

  if (globalReset) {
    return <div></div>
  }

  useEffect(() => {
    const isEmpty = emptyLayer
    if (!isEmpty) return
    if (map.current?.getMap) {
      const _map = map.current.getMap()

      const id = setTimeout(() => {
        try {
          _map.removeLayer('satellite')
        } catch (error) {
          console.log('error', error)
        }
      }, 500)
      return () => clearTimeout(id)
    }
  }, [emptyLayer])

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
          mapStyle={
            emptyLayer
              ? mapStyles[-1]
              : `mapbox://styles/mapbox/${valueMapStyle || 'satellite-v9'}`
          }
          onClick={e => {
            const newMap = map.current.getMap()

            if (e.features.length > 0) {
              const featuresArray = e.features.filter(e => {
                if (e.layer.id == 'pointsSource') return true
                else return false
              })

              try {
                setPopupData({
                  Data: _.get(featuresArray, '[0].properties.Data'),
                  Velocidade: _.get(featuresArray, '[0].properties.Velocidade'),
                  Operador: _.get(featuresArray, '[0].properties.Operador'),
                  Frente: _.get(featuresArray, '[0].properties.Frente'),
                  OcorrenciaTipo: _.get(
                    featuresArray,
                    '[0].properties.OcorrenciaTipo'
                  ),
                  Longitude: _.get(e.lngLat, '[0]'),
                  Latitude: _.get(e.lngLat, '[1]'),
                })

                setShowPopup(true)
              } catch (error) {
                console.log('setPopupData.error', error)
              }
            }
          }}
          // onStyleLoad={onStyleLoad}
          onViewportChange={viewport => {
            // const map = map.current.getMap()

            setMapViewport({
              ...viewport,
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
          <div style={style.fullscreenControlStyle}>
            <FullscreenControl />
          </div>
          <div style={style.navStyle}>
            <NavigationControl />
          </div>
          <div style={style.scaleControlStyle}>
            <ScaleControl />
          </div>

          <div style={style.configsStyle}>
            {/** MAP STYLE */}
            <Tooltip title="Map Style">
              <Button
                shape="circle"
                icon={<BgColorsOutlined />}
                onClick={toggleDrawerStyle}
              />
            </Tooltip>
            <Drawer
              placement="right"
              closable={false}
              onClose={toggleDrawerStyle}
              visible={visibleStyle}
            >
              <Styles
                valueMapStyle={valueMapStyle}
                onChangeValue={val => setValueMapStyle(val.target.value)}
                onSetLayer={layer => updateLayer(layer)}
              />
            </Drawer>
            {appcontext ? <ModalVirtualFence /> : null}

            {/** MAP WMS */}
            <Tooltip title="Layers">
              <Button
                shape="circle"
                icon={<BlockOutlined />}
                onClick={toggleDrawerWms}
              />
            </Tooltip>
            <Drawer
              placement="right"
              closable={false}
              onClose={toggleDrawerWms}
              visible={visibleWms}
            >
              <Wms
                valueMapStyle={valueMapStyle}
                onChangeValue={val => setValueMapStyle(val.target.value)}
                onSetMineLayer={Minelayer => updateMineLayer(Minelayer)}
              />
            </Drawer>

            <Tooltip title="Search Equipments">
              <Button
                shape="circle"
                icon={<SearchOutlined />}
                onClick={toggleDrawerSearchEquipment}
                hidden={!searchEquipmentsVisible}
              />
            </Tooltip>
            <Drawer
              placement="right"
              closable={true}
              onClose={toggleDrawerSearchEquipment}
              visible={visibleSearcher}
            >
              <SearchEquipment
                onUpdateLngLat={LngLat => {
                  LngLat.lng && LngLat.lat
                    ? updateLatLng(LngLat.lng, LngLat.lat)
                    : null
                }}
                onReset={handleReset}
              />
            </Drawer>
          </div>

          {showPopup && popupData.Data && (
            <Popup
              latitude={popupData.Latitude}
              longitude={popupData.Longitude}
              closeButton={true}
              closeOnClick={true}
              onClose={() => setShowPopup(false)}
              anchor="top"
              color="black"
            >
              <div
                style={{
                  color: 'blue',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                }}
              >
                <span>Data:</span>
                <span> {popupData.Data}</span>
              </div>
              <div
                style={{
                  color: 'blue',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                }}
              >
                <span>Operador:</span>
                <span> {popupData.Operador}</span>
              </div>
              <div
                style={{
                  color: 'blue',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                }}
              >
                <span>Velocidade:</span>
                <span> {popupData.Velocidade}</span>
              </div>
              <div
                style={{
                  color: 'blue',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                }}
              >
                <span>Frente:</span>
                <span> {popupData.Frente}</span>
              </div>
              <div
                style={{
                  color: 'blue',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                }}
              >
                <span>Tipo de Ocorrencia:</span>
                <span> {popupData.OcorrenciaTipo}</span>
              </div>
            </Popup>
          )}

          <Polygon
            selectedGeomFeaturesID={selectedGeomFeaturesID}
            close={toggleDrawerMetadata}
            scale={scale}
            origem={origem?.description}
            destino={destino?.description}
            mapType={mapType}
          />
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
