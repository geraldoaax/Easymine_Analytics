import React, {
  useState,
  useRef,
  useCallback,
  useContext,
  useEffect,
} from 'react'
import {
  Editor,
  MapGLDraw,
  DrawPolygonMode,
  EditingMode,
  RENDER_STATE,
} from 'react-map-gl-draw'
import { Marker, Popup } from 'react-map-gl'

import { ViewMode, ModifyMode } from '@nebula.gl/edit-modes'
import { MapContext } from '@/components/Map/Context'
import MyMarker from '@/components/Map/Polygon/mymarker'
import {
  getSecurityArea,
  getGeomFeaturesById,
  updateGeomFeatures,
  updateSecurityArea,
} from '../services/api'

import intersect from '@turf/intersect'
import * as turf from '@turf/helpers'
import center from '@turf/center'
import { getCookies } from '@/utils/cookies'

import { SaveTwoTone, EditTwoTone, LeftCircleFilled } from '@ant-design/icons'
import { update } from '@umijs/deps/compiled/lodash'

import { formatMessage } from 'umi'
import { notification } from 'antd'

const myPosition = {
  margin: '175px 0 0 10px',
}

export default function Polygon(props) {
  const {
    close,
    layerJSON,
    selectedGeomFeaturesID,
    scale,
    mapType,
    origem,
    destino,
  } = props
  const editorRef = useRef(null)

  const openNotificationWithIcon = (
    Brand,
    returnMessage,
    returnDescription
  ) => {
    notification[Brand]({
      message: returnMessage,
      description: returnDescription,
    })
  }

  const [mode, setMode] = useState(null)
  const [selectedFeatureIndex, setSelectedFeatureIndex] = useState()
  const [StyleMode, setStyleMode] = useState('')
  const [polygonData, setPolygonData] = useState([])
  const [shouldCheck, setShouldCheck] = useState([])
  const [featureData, setFeatureData] = useState({})
  const [showPolygonData, setShowPolygonData] = useState(null)
  const [latitude, setLatitude] = useState()
  const [longitude, setLongitude] = useState()
  const [title, setTitle] = useState()
  const [updateFeatures, setUpdateFeatures] = useState(false)
  const [showUpdateMessage, setShowUpdateMessage] = useState(false)
  const [selectedUpdateFeature, setSelectedUpdateFeature] = useState()
  const [updatedFeature, setUpdatedFeature] = useState()

  const {
    color,
    polygonName,
    setSelectedFeature,
    selectedFeature,
    onFinish,
    setOnFinish,
    intersection,
    setIntersection,
    updateCode,
    setLayerSelected,
    json,
    setJson,
    group,
    setGroup,
  } = useContext(MapContext)
  const appcontext = useContext(MapContext)

  const autoSelectLoadingTippingLayer = () => {
    const geojson = `${getCookies('apiUrlCore') +
      'map/v1/source-destiny-geojson'}`

    setJson(null)
    setGroup(null)

    fetch(geojson, {}).then(response =>
      response.json().then(layer => {
        setJson(layer)
        setGroup(geojson)
      })
    )
  }

  const onSelect = useCallback(options => {
    if (options.selectedFeature) {
      setLongitude(options.mapCoords[0])
      setLatitude(options.mapCoords[1])
      setTitle(options.selectedFeature.properties.title)
      setSelectedUpdateFeature(options.selectedFeature)
    } else {
      setLongitude(null)
      setLatitude(null)
      setTitle(null)
      setSelectedUpdateFeature(null)
    }
  }, [])

  const onDelete = useCallback(() => {
    try {
      let data = editorRef.current.getFeatures()

      const newData = data.filter(d => {
        if (!d.properties.GeomFeaturesID) return false
        else return true
      })

      setShowPolygonData(newData)

      setIntersection(false)
    } catch (error) {}
  }, [selectedFeatureIndex])

  const onUpdate = (data, editType) => {
    if (editType === 'addFeature') {
      setMode(new EditingMode())

      setSelectedUpdateFeature(data[data.length - 1])
      setShouldCheck(Math.random() * 2.5)
    }
    if (
      data &&
      (editType === 'movePosition' || editType === 'removePosition')
    ) {
      updateRealTime(data)
      setShouldCheck(Math.random() * 2.5)
    }

    setShowPolygonData(data)
  }

  const updateRealTime = getSelectedFeature => {
    getSelectedFeature.map(feature => {
      if (
        feature.properties.GeomFeaturesID ===
        selectedUpdateFeature.properties.GeomFeaturesID
      ) {
        setUpdatedFeature(feature)
      }
    })
  }

  const features = editorRef.current && editorRef.current.getFeatures()

  setSelectedFeature(
    features &&
      (features[selectedFeatureIndex] || features[features.length - 1])
  )

  function getEditHandleStyle({ state }) {
    if (StyleMode !== 'ModifyMode') {
      switch (state) {
        case RENDER_STATE.SELECTED:
        case RENDER_STATE.HOVERED:
        case RENDER_STATE.UNCOMMITTED:
          return {
            fill: 'rgb(251, 176, 59)',
            fillOpacity: 1,
            stroke: 'rgb(255, 255, 255)',
            strokeWidth: 2,
            r: 7,
          }

        default:
          return {
            fill: 'rgb(251, 176, 59)',
            fillOpacity: 1,
            stroke: 'rgb(255, 255, 255)',
            strokeWidth: 2,
            r: 5,
          }
      }
    } else {
      switch (state) {
        case RENDER_STATE.SELECTED:
        case RENDER_STATE.HOVERED:
        case RENDER_STATE.UNCOMMITTED:
          return {
            fill: 'rgb(204, 27, 52)',
            fillOpacity: 1,
            stroke: 'rgb(255, 255, 255)',
            strokeWidth: 2,
            r: 7,
          }

        default:
          return {
            fill: 'rgb(204, 27, 52)',
            fillOpacity: 1,
            stroke: 'rgb(255, 255, 255)',
            strokeWidth: 2,
            r: 5,
          }
      }
    }
  }

  function getFeatureStyle({ feature, state }) {
    switch (state) {
      case RENDER_STATE.SELECTED:
      case RENDER_STATE.HOVERED:
      case RENDER_STATE.UNCOMMITTED:
      case RENDER_STATE.CLOSING:
        return {
          stroke: 'rgb(251, 176, 59)',
          strokeWidth: 1,
          fill: 'rgb(251, 176, 59)',
          fillOpacity: 0.1,
          strokeDasharray: '4,2',
        }

      default:
        return {
          stroke:
            feature.properties.color ||
            `rgb(${color.r}, ${color.g}, ${color.b})`,
          strokeWidth: 1,
          fill:
            feature.properties.color ||
            `rgb(${color.r}, ${color.g}, ${color.b})`,
          fillOpacity: 0.0,
        }
    }
  }

  const drawTools = (
    <div className="mapboxgl-ctrl-top-left">
      <div className="mapboxgl-ctrl-group mapboxgl-ctrl" style={myPosition}>
        <button
          type="button"
          className="mapbox-gl-draw_ctrl-draw-btn mapbox-gl-draw_point"
          title="Open Modal"
          onClick={() => {
            close(true)
          }}
        />
        <button
          type="button"
          className="mapbox-gl-draw_ctrl-draw-btn mapbox-gl-draw_polygon"
          title="Polygon tool (p)"
          onClick={() => {
            if (json) {
              let data = editorRef.current.getFeatures()

              const newData = data.filter(d => {
                if (!d.properties.GeomFeaturesID) return true
                else return false
              })

              // console.log('newData', newData)

              setMode(
                newData.length <= 0 ? new DrawPolygonMode() : new ViewMode()
              )

              close(true)
            }
          }}
        />
        <button
          type="button"
          title="Add Point"
          onClick={() => {
            setMode(new EditingMode())
            setStyleMode('EditingMode')
          }}
        >
          <EditTwoTone twoToneColor="#000" />
        </button>

        <button
          type="button"
          className="mapbox-gl-draw_ctrl-draw-btn mapbox-gl-draw_line"
          title="Remove Point"
          onClick={() => {
            setMode(new ModifyMode())
            setStyleMode('ModifyMode')
          }}
        />

        <button
          type="button"
          className="mapbox-gl-draw_ctrl-draw-btn mapbox-gl-draw_trash"
          title="Delete"
          onClick={onDelete}
        />
        <button
          type="button"
          title="Save"
          onClick={() => {
            if (!intersection) {
              if (selectedUpdateFeature) {
                setUpdateFeatures(true)
                openNotificationWithIcon(
                  'success',
                  formatMessage({ id: 'geomfeatures.update.success' })
                )
              } else {
                openNotificationWithIcon(
                  'warning',
                  formatMessage({ id: 'securityArea.add.error.withoutPolygon' })
                )
              }
            } else {
              openNotificationWithIcon(
                'warning',
                formatMessage({ id: 'securityArea.add.errorIntersection' })
              )
            }
          }}
        >
          <SaveTwoTone twoToneColor="#000" />
        </button>
      </div>
    </div>
  )

  useEffect(() => {
    if (mapType === 'Map-LoadAndTipping') autoSelectLoadingTippingLayer()
  }, [origem, destino])

  useEffect(() => {
    const getData = async () => {
      const result = await getSecurityArea()
      setPolygonData(result.features)
    }
    getData()

    onFinish ? close(false) : null
  }, [onFinish, updateCode])

  const filterMapLoadingAndTipping = json => {
    if (mapType === 'Map-LoadAndTipping') {
      return json.features.filter(
        ({ properties }) =>
          properties?.title &&
          (properties?.title === origem || properties?.title === destino)
      )
    } else {
      return json.features
    }
  }

  useEffect(() => {
    json && json.features
      ? setShowPolygonData(filterMapLoadingAndTipping(json))
      : setShowPolygonData(null)
  }, [json, onFinish])

  useEffect(() => {
    const getData = async () => {
      if (selectedGeomFeaturesID) {
        const data = await getGeomFeaturesById({ id: selectedGeomFeaturesID })
        setFeatureData(data)
      }
    }

    getData()
  }, [selectedGeomFeaturesID])

  useEffect(() => {
    const updateData = async () => {
      if (updateFeatures && group.includes('security')) {
        let data = editorRef.current.getFeatures()

        const newData = data.filter(d => {
          if (
            d.properties.GeomFeaturesID ===
            selectedUpdateFeature.properties.GeomFeaturesID
          ) {
            return true
          } else {
            return false
          }
        })

        newData[0].properties.GeomFeaturesID
          ? await updateSecurityArea({
              AreaID: newData[0].properties.GeomFeaturesID,
              feature: newData[0].geometry,
            })
          : null
      } else if (updateFeatures) {
        let data = editorRef.current.getFeatures()
        const newData = data.filter(d => {
          if (
            d.properties.GeomFeaturesID ===
            selectedUpdateFeature.properties.GeomFeaturesID
          ) {
            return true
          } else {
            return false
          }
        })
        try {
          newData[0].properties.GeomFeaturesID
            ? await updateGeomFeatures({
                GeomFeaturesID: newData[0].properties.GeomFeaturesID,
                feature: newData[0].geometry,
              })
            : null
        } catch (error) {}
      }
      setUpdateFeatures(false)
    }
    updateData()
  }, [updateFeatures, intersection])

  useEffect(() => {
    try {
      const withoutSame = polygonData.filter(element => {
        if (
          selectedUpdateFeature.properties &&
          element.properties.GeomFeaturesID ===
            selectedUpdateFeature.properties.GeomFeaturesID
        )
          return false
        else return true
      })

      const checkPolygon = withoutSame.filter(element => {
        let geometry1 = turf.polygon(element.geometry.coordinates)

        let geometry2 = {}
        if (
          updatedFeature != undefined &&
          updatedFeature.geometry.coordinates.length >= 1
        ) {
          //console.log('updatedFeature', updatedFeature)
          geometry2 = turf.polygon(updatedFeature.geometry.coordinates)
        } else {
          //console.log('selectedUpdateFeature', selectedUpdateFeature)
          geometry2 = turf.polygon(selectedUpdateFeature.geometry.coordinates)
        }

        if (intersect(geometry1, geometry2)) return true
        else return false
      })

      if (checkPolygon.length >= 1 && group.includes('security')) {
        setIntersection(true)
      } else {
        //console.log('polygonName', polygonName)
        if (checkPolygon.length >= 1 && polygonName.includes('security')) {
          setIntersection(true)
        } else {
          setIntersection(false)
        }
      }
    } catch (error) {}
  }, [shouldCheck])

  return (
    <>
      {json ? (
        <Editor
          ref={editorRef}
          style={{ width: '100%', height: '100%' }}
          clickRadius={12}
          mode={mode}
          onSelect={onSelect}
          onUpdate={({ data, editType }) => {
            onUpdate(data, editType)
          }}
          editHandleShape="circle"
          featureStyle={getFeatureStyle}
          editHandleStyle={getEditHandleStyle}
          features={json ? showPolygonData : null}
        />
      ) : null}

      {
        //<MyMarker scale={scale} />
      }

      {latitude && longitude && title ? (
        <Marker latitude={latitude} longitude={longitude}>
          <div
            style={{ color: 'white', fontWeight: 'bold', cursor: 'pointer' }}
          >
            {title}
          </div>
        </Marker>
      ) : null}

      {mapType !== 'Historic' ? drawTools : null}
    </>
  )
}
