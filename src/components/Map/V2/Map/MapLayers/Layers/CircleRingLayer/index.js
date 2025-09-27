import { useEffect, useState } from 'react'
import { Layer, Source } from 'react-map-gl'
import { useViewMap } from '../../../MapContext'

const createGeoJSONCircleRing = function (center, innerRadiusInKm, outerRadiusInKm, points) {
  if (!points) points = 64;

  var coords = {
    latitude: center[1],
    longitude: center[0]
  };

  var innerKm = innerRadiusInKm;
  var outerKm = outerRadiusInKm;

  var innerCoords = [];
  var outerCoords = [];
  var distanceXInner = innerKm / (111.320 * Math.cos(coords.latitude * Math.PI / 180));
  var distanceYInner = innerKm / 110.574;
  var distanceXOuter = outerKm / (111.320 * Math.cos(coords.latitude * Math.PI / 180));
  var distanceYOuter = outerKm / 110.574;

  var theta, x, y;
  for (var i = 0; i < points; i++) {
    theta = (i / points) * (2 * Math.PI);
    x = distanceXInner * Math.cos(theta);
    y = distanceYInner * Math.sin(theta);
    innerCoords.push([coords.longitude + x, coords.latitude + y]);

    x = distanceXOuter * Math.cos(theta);
    y = distanceYOuter * Math.sin(theta);
    outerCoords.push([coords.longitude + x, coords.latitude + y]);
  }

  innerCoords.push(innerCoords[0]);
  outerCoords.push(outerCoords[0]);

  return {
    "type": "Polygon",
    "coordinates": [outerCoords, innerCoords]
  };
};


const defaultProps = {
  opacity: 0.5,
  color: '#ff0000',
  radius: 10,
  strokeColor: '#fff',
  latitude: -19.600735858577437,
  longitude: -46.92846859835491
}

/**
 * @typedef { import('./index').CircleRingLayerProps } CircleRingLayerProps
 * @param {{ data:CircleRingLayerProps[], id?:string, visible?:boolean }} props  
 */
export const CircleRingLayer = ({
  data = [],
  id = 'circle-ring',
  visible = true,
}) => {


  const [geoJsonCircle, setGeoJsonCircle] = useState(null)
  const [layerBeforeId, setLayerBeforeId] = useState()

  const { hasLayer, mapStyle } = useViewMap()

  const LoadGeoJson = async () => {

    const features = data.map(feature => (
      {
        type: 'Feature',
        properties: {
          ...defaultProps,
          ...feature
        },
        geometry: createGeoJSONCircleRing([feature.longitude, feature.latitude], feature.innerRadius, feature.outerRadius, 64)
      }
    ))


    const geojson = {
      type: 'FeatureCollection',
      features
    }

    setLayerBeforeId(
      hasLayer('line-animation') ? 'line-animation' : undefined
    )
    setGeoJsonCircle(geojson)
  }

  useEffect(() => {
    setLayerBeforeId(hasLayer('line-animation') ? 'line-animation' : undefined)
  }, [mapStyle])

  useEffect(() => {
    LoadGeoJson().catch(error => console.log(error))
  }, [data])

  if (!visible || !geoJsonCircle) return null

  return (
    <Source id={id} type="geojson" data={geoJsonCircle}>
      <Layer
        id={`layer-${id}`}
        beforeId={layerBeforeId}
        type="fill"
        source={id}
        paint={{
          "fill-color": ['get', 'color'],
          "fill-opacity": ['get', 'opacity'],
          "fill-outline-color": ['get', 'strokeColor'],
        }}
      />
    </Source>
  )
}
