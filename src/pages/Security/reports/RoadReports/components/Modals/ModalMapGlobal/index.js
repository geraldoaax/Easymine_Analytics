import { useContext, useEffect, useMemo, useState } from 'react'
import { Map } from '@/components/Map/V2/Map'
import { Modal } from 'antd'
import { useShapeFiles } from '@/Hooks/useShapeFiles'
import { ReportContext } from '../../../Context/ReportContext'
import { Header } from './components/Header'
import { PointMarker } from './components/PointMarker'
import { SearchOutlined } from '@ant-design/icons'


export const ModalMapGlobal = () => {
  const { closeMapGlobal: closeMap, isModalMapGlobal: visible, mapModalGlobalData } = useContext(
    ReportContext
  )
  const [shapes] = useShapeFiles()
  const [refreshViewPort, setRefreshViewPort] = useState(false)
  const [resetViewport] = useState(false)

  const data = useMemo(() => {
    const mapRecordList = mapModalGlobalData.current

    if (!mapRecordList) return []

    return mapRecordList.map(mapRecord => {
      const latitude = _.get(mapRecord, 'latitude')
      const longitude = _.get(mapRecord, 'longitude')
      const tag = _.get(mapRecord, 'tag')
      const description = _.get(mapRecord, 'description')
      const operator = _.get(mapRecord, 'operator')
      const dateTime = _.get(mapRecord, 'dateTime')

      return {
        latitude,
        longitude,
        tag,
        description,
        operator,
        dateTime,
      }
    })
  }, [mapModalGlobalData, visible])

  const status = {
    loading: false,
    error: null,
  }


  const handleClose = () => {
    closeMap && closeMap()
  }
  const handleFocus = () => {
    setRefreshViewPort(prev => !prev)
  }


  useEffect(
    () => {
      if (!visible) return
      const id = setTimeout(() => {
        handleFocus();
      }, 2000)
      return () => clearTimeout(id)
    }, [visible, data]
  )

  return (
    <Modal
      title={<div />}
      open={visible}
      confirmLoading={status.loading}
      onCancel={handleClose}
      footer={[]}
      width="90%"
    >
      <div>
        <Map
          style={{
            height: '80vh',
            borderRadius: '100px',
          }}
        >
          <Map.View>
            {Array.isArray(data) && data.length > 0 ? <Map.View.Focus
              longitude={data[0].latitude}
              latitude={data[0].longitude}
              zoom={16}
              reset={resetViewport}
              monitorViewport={refreshViewPort}
            /> : null}
            <Map.ActionsBar>
              <Map.ActionsBar.Button
                Icon={<SearchOutlined />}
                onClick={handleFocus}
                hintId={'mapEquipment.search'}
              />
              <Map.ActionsBar.StyleButton />
              <Map.ActionsBar.ShapeButton shapes={shapes} />
            </Map.ActionsBar>
            <Map.Shapes.Choose shapes={shapes} />
            <Map.CursorPosition />

            <div>
              <Map.Controls.FullScreen />
              <Map.Controls.Navigation />
              <Map.Controls.Scale />
            </div>


            {data.map(({ latitude, longitude, description, tag, operator, dateTime }) => (
              <PointMarker
                key={`${latitude}-${longitude}`}
                longitude={latitude} //precisa ser invertido
                latitude={longitude} //precisa ser invertido
                description={description}
                tag={tag}
                operator={operator}
                dateTime={dateTime}
              />))}
          </Map.View>
        </Map>
      </div>
    </Modal>
  )
}