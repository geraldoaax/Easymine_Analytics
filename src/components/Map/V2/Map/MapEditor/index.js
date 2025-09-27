import { useCallback, useRef, useState } from 'react'
import {
  Editor,
  RENDER_STATE,
  DrawPolygonMode,
  EditingMode,
} from 'react-map-gl-draw'
import { MapEditorProvider } from './context'
import { ModifyMode, ViewMode } from '@nebula.gl/edit-modes'
import { MapEditorBar } from './components/MapEditorBar'
import { MapEditorState } from './components/MapEditorState'
import { MapEditorPoints } from './components/MapEditorPoints'
import { formatMessage } from 'umi'
import { notification } from 'antd'

function getFeatureStyle({ feature, state, color }) {
  switch (state) {
    case RENDER_STATE.SELECTED:
    case RENDER_STATE.HOVERED:
      return {
        stroke: 'rgb(251, 176, 59)',
        strokeWidth: 1,
        fill: feature.properties.color || color,
        fillOpacity: 0.5,
      }

    case RENDER_STATE.UNCOMMITTED:
    case RENDER_STATE.CLOSING:
      return {
        stroke: 'rgb(251, 176, 59)',
        strokeWidth: 1,
        fill: 'rgb(251, 176, 59)',
        fillOpacity: 0.3,
        strokeDasharray: '4,2',
      }

    default:
      return {
        stroke: '#DDD',
        strokeWidth: 2,
        strokeOpacity: 1,
        fill: feature.properties.color || color,
        fillOpacity: 0.8,
      }
  }
}

function getEditHandleStyle({ state, isModifyMode }) {
  if (isModifyMode) {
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
          fill: '#00f3b1',
          fillOpacity: 1,
          stroke: 'rgb(255, 255, 255)',
          strokeWidth: 2,
          r: 5,
        }
    }
  }
}

export const MapEditor = ({
  children,
  value,
  onChange,
  initialProperties,
  pointLimit = 100,
}) => {
  const [mode, setMode] = useState(null)
  const [options, setOptions] = useState(null)

  const mapEditorRef = useRef(null)

  const isDrawMode = mode instanceof DrawPolygonMode
  const isModifyMode = mode instanceof ModifyMode
  const isEditMode = mode instanceof EditingMode
  const isViewMode = mode instanceof ViewMode

  const color =
    _.get(value, '[0].properties.color', 'rgb(251, 176, 59)') ||
    'rgb(251, 176, 59)'

  const onDelete = () => {
    onChange && onChange([])
  }

  const handleSelect = useCallback(
    options => {
      if (!(mode instanceof ModifyMode)) {
        const { selectedFeature } = options || {}
        const { geometry } = selectedFeature || {}
        const coordinates = geometry?.coordinates?.[0]
        if (
          coordinates &&
          coordinates.length > pointLimit - 1 &&
          mapEditorRef.current
        ) {
          // removendo pontos que excedem o limite
          // e cria uma copia do primeiro ponto no final do array para fechar a cerca
          const updatedCoordinates = [
            ...coordinates?.slice(0, pointLimit - 1),
            coordinates[0],
          ]

          setOptions(prev => ({
            ...prev,
            selectedFeature: {
              ...prev?.selectedFeature,
              geometry: {
                type: 'Polygon',
                coordinates: [updatedCoordinates],
              },
              type: 'Feature',
              properties: {
                guideType: 'editHandle',
                editHandleType: 'existing',
                featureIndex: -1,
                positionIndexes: [4],
              },
            },
          }))

          if (onChange) {
            onChange([
              {
                ...options.selectedFeature,
                geometry: {
                  ...options.selectedFeature.geometry,
                  coordinates: [updatedCoordinates],
                },
              },
            ])
          }
          setMode(new ViewMode())
          notification.warning({
            message: formatMessage({ id: 'map.editor.polygon.points.limit' }),
            description: formatMessage(
              {
                id: 'map.editor.polygon.points.limit.reached',
              },
              { limitValue: pointLimit }
            ),
          })
        }
      }
      setOptions(options)
    },
    [mode]
  )

  const handleUpdate = ({ data, editType }) => {
    switch (editType) {
      case 'addFeature':
        setMode(new ViewMode())
        const feature = _.get(data, '[0]', {})

        const newFeature = {
          ...feature,
          properties: initialProperties || feature.properties,
        }

        return onChange && onChange([newFeature])

      // case 'addPosition':
      //   console.log('addPosition', data)
      //   break
      // case 'removePosition':
      //   console.log('removePosition', data)
      //   break
      // case 'movePosition':
      //   console.log('movePosition', data)
      //   break
      default:
        break
    }

    onChange && onChange(data)
  }

  if (!value) return null

  return (
    <MapEditorProvider
      value={{
        mapEditorRef,
        mode,
        setMode,
        isViewMode,
        isDrawMode,
        isEditMode,
        isModifyMode,
        onDelete,
        geojson: value,
        options,
      }}
    >
      <>
        <Editor
          ref={mapEditorRef}
          style={{
            width: '100%',
            height: '100%',
            cursor: isViewMode ? 'grab' : 'pointer',
          }}
          clickRadius={12}
          mode={mode}
          onUpdate={handleUpdate}
          onSelect={handleSelect}
          editHandleShape="circle"
          featureStyle={({ feature, state }) =>
            getFeatureStyle({ feature, state, color })
          }
          editHandleStyle={({ state }) =>
            getEditHandleStyle({ state, isModifyMode })
          }
          features={value}
        />
        {children}
      </>
    </MapEditorProvider>
  )
}

MapEditor.Bar = MapEditorBar
MapEditor.State = MapEditorState
MapEditor.Points = MapEditorPoints
