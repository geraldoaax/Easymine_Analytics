import React from 'react'
import { Input, InputProps } from 'antd'
import { StaticSelect } from '@/components/Selects/StaticSelect';


/**
 * 
 * @param {InputProps} props 
 * @returns {JSX.Element}
 */
export const InputText = (props) => {

  if (props.disabled) return <StaticSelect
    value={props.value}
  />

  return (
    <Input
      style={{ width: '100%' }}
      {...props}
    />
  );
}