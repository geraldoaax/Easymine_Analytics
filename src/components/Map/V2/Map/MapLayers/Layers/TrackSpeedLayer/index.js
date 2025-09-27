import { useEffect, useState } from 'react'
import { Layer, Source } from 'react-map-gl'
import { useViewMap } from '../../../MapContext'
import { SourceImage } from '../../../Extensions/SourceImage'
import { scale } from '@/pages/Security/controls/GeoHeatmapSpeed/constants/GeoHeatmapSpeed'

const arrowImageUrl = '/images/assets/geoTrack/arrow.png'

export const TrackSpeedLayer = ({ tracks, visible = true }) => {
  const { mapRef } = useViewMap()
  const [styleLoaded, setStyleLoaded] = useState(0)

  const getInfractionGeoJson = () => {
    let features = []
    let coordinates = []

    for (let i = 0; i < tracks.length; i++) {
      const track = tracks[i]
      const Velocidade = track.Velocidade

      if (Velocidade >= 40) {
        coordinates.push([track.Longitude, track.Latitude])
      } else {
        if (coordinates.length > 1) {
          features.push({
            type: 'Feature',
            geometry: {
              type: 'LineString',
              coordinates,
            },
          })
        }
        coordinates = []
      }
    }

    const infractionGeoJson = {
      type: 'FeatureCollection',
      features,
    }

    return infractionGeoJson
  }

  const getArrowGeoJson = () => {
    const coordinates = tracks.map(track => {
      return [track.Longitude, track.Latitude]
    })

    const arrowGeoJson = {
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          geometry: {
            type: 'LineString',
            coordinates,
          },
        },
      ],
    }

    return arrowGeoJson
  }

  const getPointGeoJson = () => {
    const features = tracks.map(track => {
      const coordinates = [track.Longitude, track.Latitude]

      return {
        type: 'Feature',
        properties: {
          ...track,
        },
        geometry: {
          type: 'Point',
          coordinates,
        },
      }
    })

    const pointGeoJson = {
      type: 'FeatureCollection',
      features,
    }

    return pointGeoJson
  }

  useEffect(() => {
    if (!mapRef.current) return

    const map = mapRef.current.getMap()

    const forceUpdate = () => {
      setStyleLoaded(version => version + 1)
    }
    map.on('styledata', forceUpdate)

    return () => {
      map.off('styledata', forceUpdate)
    }
  }, [mapRef])

  if (!visible || !_.isArray(tracks) || _.isEmpty(tracks)) return null

  return (
    <>
      <Source id="pointsSource" type="geojson" data={getPointGeoJson()}>
        <Layer
          id="points-layer"
          type="circle"
          source="pointsSource"
          paint={{
            'circle-radius': 10,
            // 'circle-color': 'white'

            'circle-color': [
              'interpolate',
              ['linear'],
              ['get', 'Velocidade'],
              ...scale,
            ],
          }}
        />
      </Source>
      <Source id="arrowSource" type="geojson" data={getArrowGeoJson()}>
        <Layer
          id="line-animation"
          beforeId="arrowId"
          type="line"
          source="arrowSource"
          layout={{ 'line-cap': 'round', 'line-join': 'round' }}
          paint={{
            'line-color': '#99f2ee',
            'line-width': {
              base: 2.5,
              stops: [
                [1, 0.5],
                [8, 3],
                [15, 6],
                [22, 8],
              ],
            },
          }}
        />

        <SourceImage name="arrow" url={arrowImageUrl}>
          <Layer
            id="arrowId"
            beforeId="points-layer"
            type="symbol"
            source="arrowSource"
            layout={{
              'symbol-placement': 'line',
              'symbol-spacing': 30,
              'icon-allow-overlap': true,
              'icon-ignore-placement': true,
              'icon-image': 'arrow',
              'icon-size': 1.5,
              visibility: 'visible',
            }}
          />
        </SourceImage>
      </Source>

      <Source
        id="infractionSource"
        type="geojson"
        data={getInfractionGeoJson()}
      >
        <Layer
          id="line-infraction"
          beforeId="arrowId-infraction"
          type="line"
          source="infractionSource"
          layout={{ 'line-cap': 'round', 'line-join': 'round' }}
          paint={{
            'line-color': '#f00',
            'line-width': {
              base: 2.5,
              stops: [
                [1, 2.5],
                [8, 5],
                [15, 8],
                [22, 10],
              ],
            },
          }}
        />

        <SourceImage name="arrow-infraction" url={arrowImageUrl}>
          <Layer
            id="arrowId-infraction"
            beforeId="points-layer"
            type="symbol"
            source="arrowSource"
            layout={{
              'symbol-placement': 'line',
              'symbol-spacing': 30,
              'icon-allow-overlap': true,
              'icon-ignore-placement': true,
              'icon-image': 'arrow',
              'icon-size': 1.5,
              visibility: 'visible',
            }}
          />
        </SourceImage>
      </Source>
    </>
  )
}
