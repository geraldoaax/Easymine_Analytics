import React from 'react'
import { Button } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import { formatMessage } from 'umi'
import { SelectMaterial } from './SelectMaterial'
import { isDuplicate } from './SelectMaterial/utils'



/**
 * 
 * @param {Object} props
 * @param {boolean} [props.disabled]
 * @param {Function} props.onChange
 * @param {Array<Array<number|undefined>>} props.value
 * @param {boolean} [props.disableDelete]
 * @param {boolean} [props.disableAdd]
 */
export const SelectMultMaterial = ({ disabled = false, onChange, value, disableDelete, disableAdd }) => {

  const handleChange = (index, _value) => {

    const newValue = Array.isArray(value) ? [...value] : []
    newValue[index] = [..._value]
    onChange && onChange(newValue)
  }


  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        gap: '10px',
      }}
    >
      {Array.isArray(value) ? value.map((v, i) => (
        <div
          style={
            {
              display: 'flex',
              flexDirection: 'row',
              gap: '10px',
              width: '100%',
            }
          }
        >
          <SelectMaterial
            key={i}
            value={v}
            onChange={(value) => handleChange(i, value)}
            disabled={disabled}
            duplicated={isDuplicate(value, i)}
          />



          {disableDelete ? null : <div
            style={{
              cursor: 'pointer',
            }}
            onClick={() => {
              onChange && onChange(value.filter((_, j) => j !== i))
            }}
          >
            <CloseCircleOutlined
              style={{
                fontSize: '20px',
                color: 'red',
              }}
            />
          </div>}
        </div>
      )) : null}

      {disableAdd ? null : <Button
        type="primary"
        style={{
          padding: '5px',
          color: 'white',
          border: 'none',
          cursor: 'pointer',
          width: '100px',
          alignSelf: 'center',
        }}
        onClick={() => {
          onChange && onChange([...value, [undefined, undefined]])
        }}
      >
        {formatMessage({ id: 'button.add' })}
      </Button>}
    </div>
  )

}
