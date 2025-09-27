import { useEffect, useState } from 'react'
import { Layer, Source } from 'react-map-gl'
import { useViewMap } from '../../../MapContext'
import { CircleLayerProps } from './index';

const createGeoJSONCircle = function (center, radiusInKm, points) {
  if (!points) points = 64;

  var coords = {
    latitude: center[1],
    longitude: center[0]
  };

  var km = radiusInKm;

  var ret = [];
  var distanceX = km / (111.320 * Math.cos(coords.latitude * Math.PI / 180));
  var distanceY = km / 110.574;

  var theta, x, y;
  for (var i = 0; i < points; i++) {
    theta = (i / points) * (2 * Math.PI);
    x = distanceX * Math.cos(theta);
    y = distanceY * Math.sin(theta);

    ret.push([coords.longitude + x, coords.latitude + y]);
  }
  ret.push(ret[0]);

  return {

    "type": "Polygon",
    "coordinates": [ret]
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
 * 
 * @param {{ data:CircleLayerProps[], id?:string, visible?:boolean }} props  
 */
export const CircleLayer = ({
  data = [],
  id = 'circle',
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
        geometry: createGeoJSONCircle([feature.longitude, feature.latitude], feature.radius, 64)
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
