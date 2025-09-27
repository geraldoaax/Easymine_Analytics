
import { Map } from '@/components/Map/V2/Map'
import { Modal, Typography, Row } from 'antd'
import { formatMessage } from 'umi'
import { useShapeFiles } from '@/Hooks/useShapeFiles'
import moment from 'moment'
import { TrackMarkerAppointment } from '@/components/Map/V2/Map/MapMarker/components/TrackMarkerAppointment'
import { getTrackPositions } from '@/Hooks/useTracking/services/api'
import { parseTrack } from '@/Hooks/useTracking'

import { ReportContext } from '../../../../Context/ReportContext'
import styles from './index.less'
import { useContext, useState, useEffect } from 'react'


const { Text } = Typography


const Title = () => {
  return (
    <Row className={styles.title}>
      <Text strong className={styles.titleText}>
        {`${formatMessage({
          id: 'report.ciclo.incontigency.loadingAndDumpingPoint.title',
        })}`}
      </Text>
    </Row>
  )
}

export const CycleLoadingAndDumpingPoint = () => {
  const { closeLoadingAndDumpingPoint,moLoadingAndDumpingPoint, selectedRowKeys, fullData} = useContext(ReportContext)
  const [shapes] = useShapeFiles()
  const [tracksData, setTracksData] = useState([])

  const DATE_FORMAT = 'YYYYMMDD HH:mm:ss'
  const visible = moLoadingAndDumpingPoint !== false


  let selectedCycles = []
  let origins = []
  let destinations = []

  if(visible){
  //preciso das informações dos ciclos selecionados
  selectedCycles = fullData.filter((cycle) => selectedRowKeys.includes(cycle.CicloID))


  //preciso agora de todas as origens e destinos dos ciclos selecionados, um vetor só de origens e um vetor só de destinos
  origins = selectedCycles.map((cycle) => cycle.FrenteLocalOrigemID)
  destinations = selectedCycles.map((cycle) => cycle.FrenteLocalDestinoID)
  }

  useEffect(() => {
    async function fetchTracks() {
      const newTracksData = [];
  
      for (let cicle of selectedCycles) {
        const { EquipamentoID } = cicle || {};
  
        const ocorrenciaCarregando = cicle?.OCORRENCIAS?.find(o => o.OcorrenciaID === 2);
        const ocorrenciaBasculando = cicle?.OCORRENCIAS?.find(o => o.OcorrenciaID === 11);
  
        const inicioCarregamento = ocorrenciaCarregando?.DataHoraInicioOcorrencia || null;
        const fimBasculamento = ocorrenciaBasculando?.DataHoraFimOcorrencia || null;
  
        if (!inicioCarregamento || !fimBasculamento || !EquipamentoID) continue;
  
        const tracks = await getTrackPositions({
          startDate: moment.utc(inicioCarregamento).format(DATE_FORMAT),
          endDate: moment.utc(fimBasculamento).format(DATE_FORMAT),
          equipmentID: EquipamentoID,
        });
  
        if (tracks.length > 1) {
          tracks[0].OCORRENCIATIPO = `${formatMessage({
            id: 'equipment.tooltip.production.loading',
          })}: `;
          tracks[tracks.length - 1].OCORRENCIATIPO = `${formatMessage({
            id: 'equipment.tooltip.production.tipper',
          })}: `;
        }
  
        const objeto = {
          DataHoraInicio: inicioCarregamento,
          DataHoraTermino: fimBasculamento,
          tracks: tracks.map(parseTrack),
        };
  
        newTracksData.push(objeto);
      }
  
      setTracksData(newTracksData);
    }
  
    if (moLoadingAndDumpingPoint) {
      fetchTracks();
    }
  }, [moLoadingAndDumpingPoint]); // inclua selectedCycles se quiser reexecutar quando mudar

  

  const handleClose = () => {
    closeLoadingAndDumpingPoint && closeLoadingAndDumpingPoint()
  }
  const loading = false



  return (
    <Modal
    title={<Title />}
      // title={`${formatMessage({ id: 'report.ciclo.incontigency.loadingAndDumpingPoint.title' })} `}
      open={visible}
      confirmLoading={loading}
      onCancel={handleClose}
      footer={[]}
      width="90%"
    >
     {visible && (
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

            {destinations.length > 0 && (
              <Map.Layers.DestinyLayer id={destinations.join(',')} />
            )}
            {origins.length > 0 && (
              <Map.Layers.SourceLayer id={origins.join(',')} />
            )}
          
            {tracksData.map((trackData, index) => (
                  <div key={index}>
                    {trackData.tracks.length > 1 && (
                      <>
                        <TrackMarkerAppointment
                          track={trackData.tracks[0]}
                          initialOpenState
                          color="#F00"
                          occurrence="CARREGAMENTO"
                        />
                        <TrackMarkerAppointment
                          track={trackData.tracks[trackData.tracks.length - 1]}
                          initialOpenState
                          color="#0F0"
                          occurrence="BÁSCULA"
                        />
                      </>
                    )}
                  </div>
                ))}
          </Map.View>
        </Map>
      </div>
     )}
    </Modal>
  )
}
