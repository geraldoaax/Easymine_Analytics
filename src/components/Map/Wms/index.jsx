// #region import do react, antd, dva e umi
import React, { PureComponent, useContext, useEffect, useState } from 'react'
import { Divider, Checkbox, Radio } from 'antd'
import { formatMessage } from 'umi'
import request from '@/utils/request'
import { MapContext } from '@/components/Map/Context'
import { getCookies } from '@/utils/cookies'
// #endregion

const Wms = props => {
  const [url, setUrl] = useState(null)
  const [mineCheck, setMineCheck] = useState(false)

  const { json, setJson, group, setGroup } = useContext(MapContext)
  console.log('setJson', setJson)

  useEffect(() => {
    mineHandleUrl()
  }, [mineCheck])

  const mineHandleUrl = async () => {
    const layer = await request('map/v1/wms-geojson', {
      method: 'GET',
    })
    setUrl(layer)
  }

  const mineHandleChange = async e => {
    console.log('e.target.checked ', e.target.checked)
    //console.log("item? item  ", item ? item : "nada");

    const mineUrl = await request('map/v1/wms-geojson', {
      method: 'GET',
    })

    if (e.target.checked) {
      try {
        await fetch(mineUrl, {}).then(response =>
          response.json().then(MineLayer => {
            props.onSetMineLayer(MineLayer)
          })
        )
      } catch (error) {
        console.log(error)
      }
    } else {
      props.onSetMineLayer(null)
    }

    console.log('URL MINE', mineUrl)
  }

  const handleChange = e => {
    // setState({ url: e.target.value });
    // console.log('url', e.target.value)

    if (e.target.value) {
      fetch(e.target.value, {}).then(response =>
        response.json().then(layer => {
          setJson(layer)
          setGroup(e.target.value)
        })
      )
    } else {
      setJson(null)
    }
  }

  let apiUrlCore = getCookies('apiUrlCore')

  const layers = [
    {
      id: '1',
      title: formatMessage({ id: 'mapLayer.title.supplyLocations' }),
      geojson: `${apiUrlCore + 'map/v1/supply-locals-geojson'}`,
    },
    {
      id: '2',
      title: formatMessage({ id: 'mapLayer.title.sourceDestination' }),
      geojson: `${apiUrlCore + 'map/v1/source-destiny-geojson'}`,
    },
    {
      id: '3',
      title: formatMessage({ id: 'mapLayer.title.securityArea' }),
      geojson: `${apiUrlCore + 'map/v1/security-area-geojson'}`,
    },
    {
      id: '4',
      title: formatMessage({ id: 'mapLayer.title.virtualFences' }),
      geojson: `${apiUrlCore + 'map/v1/virtual-fence-geojson'}`,
    },
    {
      id: '5',
      title: formatMessage({ id: 'mapLayer.title.destination' }),
      geojson: `${apiUrlCore + 'map/v1/destiny-geojson'}`,
    },
    {
      id: '6',
      title: formatMessage({ id: 'mapLayer.title.source' }),
      geojson: `${apiUrlCore + 'map/v1/source-geojson'}`,
    },
    {
      id: '0',
      title: formatMessage({ id: 'mapLayer.title.default' }),
      geojson: null, //`${API_URL + 'map/v1/security-area-geojson'}`,
    },
  ]

  return (
    <>
      <Divider>{formatMessage({ id: 'mapLayer.title.customLayers' })}</Divider>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <Radio.Group onChange={handleChange}>
          {layers.map(value => (
            <Radio
              style={{ margin: 4 }}
              value={value.geojson}
              //onChange={event => handleChange(event, value)}
            >
              {value.title}
            </Radio>
          ))}
        </Radio.Group>
        <Checkbox style={{ margin: 4 }} onChange={mineHandleChange}>
          Mina
        </Checkbox>
      </div>
    </>
  )
}

export default Wms
