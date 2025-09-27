import React, { useContext, useEffect } from 'react'
import { formatMessage } from 'umi'
import { Row, Col, Select } from 'antd'
import area from '@turf/area'

import { MapContext } from '@/components/Map/Context'
import ColorPicker from '@/components/Map/Polygon/colorpicker'
import { getCookies } from '@/utils/cookies'

const { Option } = Select

const padding02 = {
  padding: '0.2rem',
  borderColor: 'white',
}

export default function GeralInfoForm(props) {
  const { lngLat, onSetLayer, onSetGroup } = props

  const {
    selectedFeature,
    setColor,
    polygonName,
    setPolygonName,
    setJson,
    group,
    setGroup,
  } = useContext(MapContext)

  const handleChange = value => {
    setPolygonName(value)
    setGroup(value)
    let fetchValue = value
    if (fetchValue) {
      let geoJSON
      let apiUrlCore = getCookies('apiUrlCore')
      switch (fetchValue) {
        case 'source':
          geoJSON = `${apiUrlCore + 'map/v1/source-geojson'}`

          break
        case 'refuelling':
          geoJSON = `${apiUrlCore + 'map/v1/supply-locals-geojson'}`
          break
        case 'destiny':
          geoJSON = `${apiUrlCore + 'map/v1/destiny-geojson'}`
          break
        case 'virtualFence':
          geoJSON = `${apiUrlCore + 'map/v1/virtual-fence-geojson'}`
          break
        case 'securityArea':
          geoJSON = `${apiUrlCore + 'map/v1/security-area-geojson'}`

          break

        default:
          break
      }
      fetch(geoJSON, {}).then(response =>
        response.json().then(layer => {
          setJson(layer)
        })
      )
    } else {
      setJson(null)
    }
  }

  //useEffect(() => {}, [polygonName])

  return (
    <>
      <Row gutter={16} style={padding02}>
        <Col className="gutter-row" span={6}>
          {formatMessage({ id: 'map.label.latitude' })}
        </Col>
        <Col className="gutter-row" span={10}>
          {lngLat && lngLat.length > 0 && lngLat[1].toFixed(6)}
        </Col>
      </Row>
      <Row gutter={16} style={padding02}>
        <Col className="gutter-row" span={6}>
          {formatMessage({ id: 'map.label.longitude' })}
        </Col>
        <Col className="gutter-row" span={10}>
          {lngLat && lngLat.length > 0 && lngLat[0].toFixed(6)}
        </Col>
      </Row>
      <Row gutter={16} style={padding02}>
        <Col className="gutter-row" span={6}>
          {formatMessage({ id: 'map.label.area' })} m<sup>2</sup>
        </Col>
        <Col className="gutter-row" span={10}>
          {
            //selectedFeature && area(selectedFeature).toFixed(2)
          }
        </Col>
      </Row>
      <Row gutter={16} style={padding02}>
        <Col className="gutter-row" span={6}>
          {formatMessage({ id: 'map.label.color' })}
        </Col>
        <Col className="gutter-row" span={10}>
          <ColorPicker setColor={setColor} />
        </Col>
      </Row>
      <Row gutter={16} style={padding02}>
        <Col className="gutter-row" span={6}>
          {formatMessage({ id: 'map.label.type' })}
        </Col>
        <Col className="gutter-row" span={10}>
          <Select
            defaultValue="disabled"
            style={{ width: 120 }}
            onChange={value => handleChange(value)}
          >
            <Option value="disabled" disabled>
              {' '}
              {formatMessage({ id: 'map.label.select' })}
            </Option>
            <Option value="source">
              {' '}
              {formatMessage({ id: 'map.label.source' })}
            </Option>
            <Option value="destiny">
              {' '}
              {formatMessage({ id: 'map.label.destiny' })}
            </Option>
            <Option value="refuelling">
              {' '}
              {formatMessage({ id: 'map.label.refuelling' })}
            </Option>
            <Option value="virtualFence">
              {' '}
              {formatMessage({ id: 'map.label.virtualFence' })}
            </Option>
            <Option value="securityArea">
              {' '}
              {formatMessage({ id: 'map.label.securityArea' })}
            </Option>
          </Select>
        </Col>
      </Row>
    </>
  )
}

/*
   {,
      title: 'Locais de abastecimento',
      geojson: `${API_URL + 'map/v1/supply-locals-geojson'}`,
    },
    {
 
      title: 'Destino/Origem',
      geojson: `${API_URL + 'map/v1/source-destiny-geojson'}`,
    },
    {

      title: 'Área de Segurança',
      geojson: `${API_URL + 'map/v1/security-area-geojson'}`,
    },
    {

      title: 'Cercas Virtuais',
      geojson: `${API_URL + 'map/v1/virtual-fence-geojson'}`,
    },
    {

      title: 'Destino',
      geojson: `${API_URL + 'map/v1/destiny-geojson'}`,
    },
    {
  
      title: 'Origem',
      geojson: `${API_URL + 'map/v1/source-geojson'}`,
    },

*/
