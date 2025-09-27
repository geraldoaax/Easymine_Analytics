import { useTracking } from '@/Hooks/useTracking'
import { Map } from '@/components/Map/V2/Map'
import { TrackLayer } from '@/components/Map/V2/Map/MapLayers/Layers/TrackLayer'
import { Modal, Typography } from 'antd'
const { Text } = Typography
import { formatMessage } from 'umi'
import { TrackerPopup } from '@/components/Map/V2/Map/MapPopup/components/TrackerPopup'
import { MapPopupItem } from '@/components/Map/V2/Map/MapPopup/components/MapPopupItem'
import { useShapeFiles } from '@/Hooks/useShapeFiles'
import moment from 'moment'
import { TrackMarker } from '@/components/Map/V2/Map/MapMarker/components/TrackMarker'
import { ReportContext } from '../../../Context/ReportContext'
import { useContext } from 'react'
import { getDefaultDateTimeFormat } from '@/utils/report/tableUtils'

const { Title } = Typography

export const ModalMapCyclo = () => {
  const { closeMap, mapRecord } = useContext(ReportContext)
  const [shapes] = useShapeFiles()

  const visible = mapRecord !== null

  const {
    EquipamentoID,
    Ocorrencias,
    CicloID,
    Tag,
    FrenteLocalOrigemID: OrigemID,
    FrenteLocalDestinoID: DestinoID,
  } = mapRecord || {}

  const carregando = Ocorrencias?.find(
    ({ OcorrenciaTipoID }) => OcorrenciaTipoID === 1
  )
  const basculando = Ocorrencias?.find(
    ({ OcorrenciaTipoID }) => OcorrenciaTipoID === 10
  )

  const DataHoraInicio = _.get(carregando, 'DataHoraInicioOcorrencia')
  const DataHoraFim = _.get(basculando, 'DataHoraFimOcorrencia')

  const [tracks, loading, error] = useTracking({
    startDate: moment.utc(DataHoraInicio).format('YYYYMMDD HH:mm:ss'),
    endDate: moment.utc(DataHoraFim).format('YYYYMMDD HH:mm:ss'),
    equipmentID: EquipamentoID,
  })

  const handleClose = () => {
    closeMap && closeMap()
  }

  return (
    <Modal
      //title={`${formatMessage({ id: 'mapCycle.title' })} ${CicloID} - ${formatMessage({ id: 'field.tag'})}: ${Tag}`}
      title={
        <Text>
          {formatMessage({ id: 'field.tag' })}: {Tag} - Ciclo:{' '}
          <Text copyable>{CicloID}</Text>
        </Text>
      }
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
      {!loading && !DataHoraInicio && (
        <Title type="warning" level={4}>
          {formatMessage({
            id: 'expressions.no.loading',
          })}
        </Title>
      )}
      {!loading && !DataHoraFim && (
        <Title type="warning" level={4}>
          {formatMessage({
            id: 'expressions.no.tipping',
          })}
        </Title>
      )}
      {!loading && (
        <div>
          <Title level={5}>
            {`${carregando &&
              `${carregando.OcorrenciaTipo}`} ${DataHoraInicio &&
              moment
                .utc(DataHoraInicio)
                .format(getDefaultDateTimeFormat())}  ${basculando &&
              `${basculando.OcorrenciaTipo}`} ${DataHoraFim &&
              moment.utc(DataHoraFim).format(getDefaultDateTimeFormat())}`}
          </Title>
        </div>
      )}

      <div>
        <Map
          style={{
            height: '70vh',
            borderRadius: '100px',
          }}
        >
          <Map.View>
            <Map.ActionsBar>
              <Map.ActionsBar.StyleButton />
              <Map.ActionsBar.ShapeButton shapes={shapes} />
            </Map.ActionsBar>

            <Map.Shapes.Choose shapes={shapes} />
            <Map.Controls.FullScreen />

            <Map.Layers.DestinyLayer id={DestinoID} />
            <Map.Layers.SourceLayer id={OrigemID} />
            <TrackLayer tracks={tracks} />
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
            {tracks.length > 1 && (
              <>
                <TrackMarker track={tracks[0]} initialOpenState />
                <TrackMarker
                  track={tracks[tracks.length - 1]}
                  initialOpenState
                  color="green"
                />
              </>
            )}
          </Map.View>
        </Map>
      </div>
    </Modal>
  )
}
