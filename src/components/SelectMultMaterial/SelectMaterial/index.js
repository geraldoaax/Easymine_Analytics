import React, { useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import { Typography } from 'antd'
import { SelectMaterialEspecification } from '@/components/Operations/SelectMaterialEspecification'
import SelectMaterialType from '@/components/SelectMaterialType'

const { Text } = Typography

/**
 * 
 * @param {Object} props
 * @param {boolean} [props.disabled]
 * @param {Function} props.onChange
 * @param {Array<number|undefined>} props.value
 * @param {boolean} [props.duplicated]
 */
export const SelectMaterial = ({ disabled = false, onChange, value, duplicated = false }) => {

  const [especificationMaterialId, setEspecificationMaterialId] = useState(null)
  const [materialTypeId, setMaterialTypeId] = useState(null)

  const handleChange = (espId, matId) => {
    const value = [espId, matId]
    onChange && onChange(value)
  }

  const handleChangeMaterialType = (value) => {
    setMaterialTypeId(value)
    handleChange(especificationMaterialId, value)
  }

  const handleChangeMaterialEspecification = (value) => {
    setEspecificationMaterialId(value)
    setMaterialTypeId(undefined)
    handleChange(value, undefined)
  }

  useEffect(() => {

    const espId = _.get(value, '[0]')
    const matId = _.get(value, '[1]')

    setMaterialTypeId(matId)
    setEspecificationMaterialId(espId)
  }, [value])

  return (
    <div
      style={{
        gap: '10px',
        width: '100%',
        display: 'inline-block',
        border: duplicated ? '1px solid red' : undefined,
        padding: '10px',
        position: 'relative',
      }}
    >
      {duplicated ? <Text style={{
        color: 'red',
        position: 'absolute',
        fontSize: 10,
        top: -12,
        left: 10,
        padding: '0 5px',
        backgroundColor: '#23232E',
      }}
      >{formatMessage({ id: 'expressions.register.exist' })} </Text> : null}
      <div
        style={{
          width: '50%',
          gap: '10px',
          float: 'left',
        }}
      >
        <SelectMaterialEspecification
          value={especificationMaterialId}
          disabled={disabled}
          EspMaterialID={especificationMaterialId}
          onChange={handleChangeMaterialEspecification}
        />
      </div>

      <div
        style={{
          width: '50%',
          gap: '10px',
          float: 'left',
          paddingLeft: '10px',
        }}
      >
        <SelectMaterialType
          value={materialTypeId}
          disabled={disabled || !especificationMaterialId}
          EspMaterialID={especificationMaterialId}
          onChange={handleChangeMaterialType}
        />
      </div>
    </div>
  )
}