import { useTracking } from '@/Hooks/useTracking'
import { Map } from '@/components/Map/V2/Map'
import { Modal, Typography } from 'antd'
const { Text } = Typography
import { formatMessage } from 'umi'
import { TrackerPopup } from '@/components/Map/V2/Map/MapPopup/components/TrackerPopup'
import { MapPopupItem } from '@/components/Map/V2/Map/MapPopup/components/MapPopupItem'
import { useShapeFiles } from '@/Hooks/useShapeFiles'
import { ReportContext } from '../../../Context/ReportContext'
import { useContext, useMemo } from 'react'
import { TrackSpeedLayer } from '@/components/Map/V2/Map/MapLayers/Layers/TrackSpeedLayer'
import { Header } from './components/Header'
import { scale } from '@/pages/Security/controls/GeoHeatmapSpeed/constants/GeoHeatmapSpeed'

const { Title } = Typography

export const ModalMapCyclo = () => {
  const { closeMap, isOpenMapModal: visible, mapModalData } = useContext(
    ReportContext
  )
  const [shapes] = useShapeFiles()

  const { startDate, endDate, equipmentId, tag, cycloId } = useMemo(() => {
    const mapRecord = mapModalData.current
    const startDate = _.get(mapRecord, 'DataHoraInicioCiclo')
    const endDate = _.get(mapRecord, 'DataHoraFimCiclo')
    const equipmentId = _.get(mapRecord, 'EquipamentoID')
    const tag = _.get(mapRecord, 'Tag')
    const cycloId = _.get(mapRecord, 'CicloID')

    return {
      startDate,
      endDate,
      equipmentId,
      tag,
      cycloId,
    }
  }, [mapModalData, visible])

  const [tracks, loading, error] = useTracking({
    startDate,
    endDate,
    equipmentID: equipmentId,
  })

  const status = useMemo(
    () => ({
      loading,
      error,
    }),
    [loading, error]
  )

  const handleClose = () => {
    closeMap && closeMap()
  }

  return (
    <Modal
      title={<Header tag={tag} cycloId={cycloId} />}
      open={visible}
      confirmLoading={loading}
      onCancel={handleClose}
      footer={[]}
      width="90%"
    >
      {error && <Text type="danger">{error.message}</Text>}
      {loading && (
        <Title type="warning" level={3}>
          {formatMessage({
            id: 'expressions.loading',
          })}
        </Title>
      )}
      {!loading && tracks.length === 0 && (
        <Title type="warning" level={4}>
          {formatMessage({
            id: 'expressions.noData',
          })}
        </Title>
      )}

      <div>
        <Map
          style={{
            height: '80vh',
            borderRadius: '100px',
          }}
        >
          <Map.Status.Loading status={status} />
          <Map.Status.Error status={status} />
          <Map.Status.Empty status={status} payload={tracks || []} />
          <Map.View>
            <Map.ActionsBar>
              <Map.ActionsBar.StyleButton />
              <Map.ActionsBar.ShapeButton shapes={shapes} />
            </Map.ActionsBar>

            <Map.Shapes.Choose shapes={shapes} />

            <div>
              <Map.Controls.FullScreen />
              <Map.Controls.Navigation />
              <Map.Controls.Scale />
              <Map.Controls.ScaleLegend scale={scale} unit="km/h" />
            </div>

            <TrackSpeedLayer tracks={tracks} />
            <TrackerPopup>
              <MapPopupItem name="dateTime" labelId="map.track.label.date" />
              <MapPopupItem
                name="speed"
                labelId="map.track.label.speed"
                unit="km/h"
              />
              <MapPopupItem
                name="operator"
                labelId="map.track.label.operator"
              />
              <MapPopupItem name="front" labelId="map.track.label.front" />
              <MapPopupItem
                name="occurrenceType"
                labelId="map.track.label.occurrence"
              />
            </TrackerPopup>
          </Map.View>
        </Map>
      </div>
    </Modal>
  )
}
