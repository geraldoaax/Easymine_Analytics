import { useContext, useEffect, useMemo, useState } from 'react'
import { Map } from '@/components/Map/V2/Map'
import { Button, Modal } from 'antd'
import { useShapeFiles } from '@/Hooks/useShapeFiles'
import { ReportContext } from '../../../Context/ReportContext'
import { Header } from './components/Header'
import { PointMarker } from './components/PointMarker'
import { useViewMap } from '@/components/Map/V2/Map/MapContext'
import { SearchOutlined } from '@ant-design/icons'


export const ModalMap = () => {
  const { closeMap, isOpenMapModal: visible, mapModalData } = useContext(
    ReportContext
  )
  const [shapes] = useShapeFiles()
  const [refreshViewPort, setRefreshViewPort] = useState(false)
  const [resetViewport] = useState(false)

  const { latitude, longitude, tag, description, operator, dateTime } = useMemo(() => {
    const mapRecord = mapModalData.current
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
  }, [mapModalData, visible])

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
    }, [visible, latitude, longitude]
  )

  return (
    <Modal
      title={<Header tag={tag} description={description} />}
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
            <Map.View.Focus
              longitude={latitude}
              latitude={longitude}
              zoom={16}
              reset={resetViewport}
              monitorViewport={refreshViewPort}
            />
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
            <PointMarker
              longitude={latitude} //precisa ser invertido
              latitude={longitude} //precisa ser invertido
              description={description}
              tag={tag}
              operator={operator}
              dateTime={dateTime}
            />


          </Map.View>
        </Map>
      </div>
    </Modal>
  )
}