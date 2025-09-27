import { useEffect, useState } from 'react'
import moment from 'moment'
import { getTrackPositions } from './services/api'

export const parseTrack = track => {
  const {
    TAGPREFIXO: TagPrefixo,
    TAGNUMERO: TagNumero,
    DATA: Data,
    LATITUDE: Latitude,
    LONGITUDE: Longitude,
    ALTITUDE: Altitude,
    VELOCIDADE: Velocidade,
    OCORRENCIATIPO: OcorrenciaTipo,
    OPERADOR: Operador,
    OPERADORID: OperadorID,
    FRENTE: Frente,
    FRENTELOCALORIGEM: FrenteLocalOrigem,
    FRENTELOCALORIGEMID: FrenteLocalOrigemID,
    FRENTELOCALDESTINO: FrenteLocalDestino,
    FRENTELOCALDESTINOID: FrenteLocalDestinoID,
    DESCRICAOROTA: DescricaoRota,
    ICONE: Icone,
  } = track

  return {
    Tag: `${TagPrefixo}-${TagNumero}`,
    Data,
    Latitude,
    Longitude,
    Altitude,
    Velocidade,
    OcorrenciaTipo,
    Operador,
    OperadorID,
    Frente,
    FrenteLocalOrigem,
    FrenteLocalOrigemID,
    FrenteLocalDestino,
    FrenteLocalDestinoID,
    DescricaoRota,
    Icone,
  }
}

export const useTracking = ({ startDate, endDate, equipmentID }) => {
  const [tracks, setTracks] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  function isDateValid(date) {
    return moment(date, 'YYYYMMDD HH:mm:ss', true).isValid()
  }

  useEffect(() => {
    const getTracks = async () => {
      if (!isDateValid(startDate) || !isDateValid(endDate) || !equipmentID) {
        return setTracks([])
      }
      try {
        setLoading(true)
        const tracks = await getTrackPositions({
          startDate,
          endDate,
          equipmentID,
        })
        if (_.isArray(tracks)) {
          setTracks(tracks.map(parseTrack))
        }
        setError(null)
      } catch (error) {
        console.error(error)
        setError(error)
      } finally {
        setLoading(false)
      }
    }
    getTracks().catch(console.error)
  }, [startDate, endDate, equipmentID])

  return [tracks, loading, error]
}
