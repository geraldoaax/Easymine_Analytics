import { useEffect, useRef, useState } from 'react'
import SelectDestinyForActivity from '@/components/Activitys/SelectDestinyForActivity'
import { fetchSources } from '../../services/api'
import { ColorText } from '@/components/ColorText'


const SelectItem = ({ value, onChange, materialId, material, source, costCenterClassificationId }) => {

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '5px 10px',
        border: '1px solid #ccc',
        borderRadius: 5,
        marginBottom: 5,
      }}
    >
      <div
        style={{
          display: 'flex',
          width: '100%',
          alignItems: 'center',
          marginBottom: 5,
        }}
      >
        <ColorText color="#00a854" size="14px" weight="bold" title={`${material}: `} />
        <ColorText color="#fcaf16" size="14px" weight="bold" title={`${source}`} />
      </div>
      <div
        style={{
          display: 'flex',
          width: '100%',
          alignItems: 'center',
        }}
      >
        <SelectDestinyForActivity
          disabled={false}
          CentroCustoClassificacaoID={costCenterClassificationId}
          MaterialID={materialId}
          value={value}
          onChange={onChange}
        />
      </div>
    </div>

  )


}

/**
 * 
 * @param {object} props
 * @param {number[]|number} props.origenIds
 * @param {number} props.CentroCustoClassificacaoID
 * @returns 
 */
export const SelectMultDestiny = ({
  origenIds,
  CentroCustoClassificacaoID,
  onChange
}) => {

  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)
  const [values, setValues] = useState([])
  const selectedSources = useRef([])

  const loadData = async () => {

    if (typeof origenIds === 'number') origenIds = [origenIds]

    if (!Array.isArray(origenIds) || origenIds.length === 0) return setData([])

    try {
      setLoading(true)
      const sources = await fetchSources({
        CentroCustoClassificacaoID, ModoCorteLavra: true, MaterialID: -1
      })

      selectedSources.current = sources.filter(item => origenIds.includes(item.FrenteLocalID))

      //remove duplicates for material and source
      const seen = new Set()
      const filteredSources = selectedSources.current.filter(item => {
        const duplicate = seen.has(`${item.Parametro5}-${item.Descricao}`)
        seen.add(`${item.Parametro5}-${item.Descricao}`)
        return !duplicate
      })

      setValues(filteredSources.map(item => ({ materialId: item.Parametro5, sourceId: item.FrenteLocalID, Descricao: item.Descricao, destinyId: null })))
      setData(filteredSources)

    } catch (error) {
      console.log(error)
    }
    finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()

  }, [origenIds, CentroCustoClassificacaoID])


  useEffect(() => {
    const destinies = selectedSources.current.map(({ Descricao, Parametro5, FrenteLocalID }) => {
      const destiny = values.find(item => item.Descricao === Descricao && item.materialId === Parametro5)
      return {
        destinyId: destiny?.destinyId,
        materialId: destiny?.materialId,
        sourceId: FrenteLocalID
      }
    })
    // console.log("destinies", destinies)
    onChange && onChange(destinies)
  }, [values])


  if (loading) return <div>Carregando...</div>

  return (
    <div
      style={{
        width: '100%',
      }}
    >
      {
        data.map((item, index) => (
          <SelectItem
            key={index}
            index={index}
            source={item.Descricao}
            material={item.TipoMaterial || ''}
            materialId={Number(item.Parametro5)}
            costCenterClassificationId={CentroCustoClassificacaoID}
            value={values[index]?.destinyId}
            onChange={(destinyId) => {
              setValues(prev => {
                const newValues = [...prev]
                newValues[index] = { ...newValues[index], destinyId }
                return newValues
              })
            }}
          />
        ))
      }
    </div>
  )

}