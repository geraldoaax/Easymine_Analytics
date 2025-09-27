import { useMemo } from 'react'
import { useMapEditor } from '../../context'

export const MapEditorPoints = ({ maxPoints, position = { top: 90, right: 10 } }) => {

  const { geojson } = useMapEditor()

  const count = useMemo(() => {
    if (!geojson) return 0
    const len = _.get(geojson, 'geometry.coordinates.length', 0)
    return len
  }, [geojson])


  if (!geojson) return null

  return (
    <>
      <div
        style={{
          position: 'absolute',
          ...position,
          backgroundColor: 'rgba(0,0,0,0.5)',
          padding: '5px 10px',
          cursor: 'pointer',
        }}
        onClick={handleOpenModal}
      >
        {`${count}/${maxPoints}`}
      </div>
    </>
  )
}
