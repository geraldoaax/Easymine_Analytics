import React, { useEffect, useState, useCallback, useContext } from 'react'
import center from '@turf/center'
import { Marker } from 'react-map-gl'

import Britador from '@/components/Map/Marker/britador'
import FrenteDeLavra from '@/components/Map/Marker/frenteDeLavra'
import PilhaDeMinerio from '@/components/Map/Marker/pilhaDeMinerio'
import PilhaEsteril from '@/components/Map/Marker/pilhaEsteril'
import PilhaPulmao from '@/components/Map/Marker/pilhaPulmao'
import Pin from '@/components/Map/Marker/pin'
import PontoDeAlimentacao from '@/components/Map/Marker/pontoDeAlimentacao'
import Posto from '@/components/Map/Marker/posto'

import { MapContext } from '@/components/Map/Context'
import { ScrollZoomHandler } from 'mapbox-gl'

const pinStyle = {
  fill: '#d00',
  stroke: 'none',
}

export default function MyMarker(props) {
  const { selectedFeature, polygonName, polygonType, polygonArea } = useContext(
    MapContext
  )

  const { scale } = props

  const [showMark, setShowMark] = useState(false)
  const [pinType, setPintType] = useState('default')
  const [latitude, setLatitude] = useState()
  const [longitude, setLongitude] = useState()

  const [tamanho, setTamanho] = useState()

  useEffect(() => {
    setTamanho(Math.pow(2, scale) * 10)
  }, [scale])

  useEffect(() => {
    if (selectedFeature) {
      try {
        //console.log('selectedFeature', selectedFeature)
        const point = center(selectedFeature, { units: 'degrees' })
        setLatitude(point.geometry.coordinates[1])
        setLongitude(point.geometry.coordinates[0])
      } catch (error) {
        //console.log(error)
      }
    } else {
      setLatitude(undefined)
      setLongitude(undefined)
    }
  }, [selectedFeature])

  useEffect(() => {
    if (selectedFeature) {
      try {
        //console.log('selectedFeature', selectedFeature)
        const point = center(selectedFeature)
        setLatitude(point.geometry.coordinates[1])
        setLongitude(point.geometry.coordinates[0])
      } catch (error) {
        console.log(error)
      }
    } else {
      setLatitude(undefined)
      setLongitude(undefined)
    }
  }, [selectedFeature])

  useEffect(() => {
    if (
      polygonName === 'source' ||
      polygonName === 'destiny' ||
      polygonName === 'refuelling'
    ) {
      setShowMark(true)
      if (polygonName === 'refuelling') {
        setPintType('posto')
      } else if (polygonType === 'britador') {
        setPintType('britador')
      } else if (polygonType === 'estoque') {
        setPintType('estoque')
      } else if (polygonType === 'frenteDeLavra') {
        setPintType('frenteDeLavra')
      } else if (polygonType === 'patio') {
        setPintType('patio')
      } else if (polygonType === 'pilhaEsteril') {
        setPintType('pilhaEsteril')
      } else if (polygonType === 'pilhaHomogeneizacao') {
        setPintType('pilhaHomogeneizacao')
      } else if (polygonType === 'pilhaPulmao') {
        setPintType('pilhaPulmao')
      } else if (polygonType === 'pontoAlimentacao') {
        setPintType('pontoAlimentacao')
      } else {
        setPintType('default')
      }
    } else {
      setShowMark(false)
      setPintType('default')
    }
  }, [polygonName, polygonType])

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [events, logEvents] = useState({})

  const onMarkerDragStart = useCallback(event => {
    logEvents(_events => ({ ..._events, onDragStart: event.lngLat }))
  }, [])

  const onMarkerDrag = useCallback(event => {
    logEvents(_events => ({ ..._events, onDrag: event.lngLat }))
  }, [])

  const onMarkerDragEnd = useCallback(event => {
    setLatitude(event.lngLat[1])
    setLongitude(event.lngLat[0])
  }, [])

  return (
    <>
      {selectedFeature && tamanho >= 25 && latitude && longitude && showMark && (
        <Marker
          longitude={longitude}
          latitude={latitude}
          offsetTop={-20}
          offsetLeft={-20}
          //draggable
          onDragStart={onMarkerDragStart}
          onDrag={onMarkerDrag}
          onDragEnd={onMarkerDragEnd}
          captureScroll={true}
        >
          {
            {
              default: <Pin style={pinStyle} size={tamanho} />,
              britador: (
                <Britador style={pinStyle} width={tamanho} height={tamanho} />
              ),
              estoque: (
                <PilhaDeMinerio
                  style={pinStyle}
                  width={tamanho}
                  height={tamanho}
                />
              ),
              frenteDeLavra: (
                <FrenteDeLavra
                  style={pinStyle}
                  width={tamanho}
                  height={tamanho}
                />
              ),
              patio: <Pin style={pinStyle} size={tamanho} />,
              pilhaEsteril: (
                <PilhaEsteril
                  style={pinStyle}
                  width={tamanho}
                  height={tamanho}
                />
              ),
              pilhaHomogeneizacao: <Pin style={pinStyle} size={80} />,
              pilhaPulmao: (
                <PilhaPulmao
                  style={pinStyle}
                  width={tamanho}
                  height={tamanho}
                />
              ),
              pontoAlimentacao: (
                <PontoDeAlimentacao
                  style={pinStyle}
                  width={tamanho}
                  height={tamanho}
                />
              ),
              posto: (
                <Posto width={tamanho} height={tamanho} style={pinStyle} />
              ),
            }[pinType]
          }
        </Marker>
      )}
    </>
  )
}
