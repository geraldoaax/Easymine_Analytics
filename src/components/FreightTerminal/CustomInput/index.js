import React, { memo, useEffect, useState } from 'react'
import { Input } from 'antd'
import styles from './index.less'

function CustomInput({
  onChange,
  value,
  disabled,
  regex,
  regexReplace = '',
  ...rest
}) {
  const [inputValue, setInputValue] = useState(value)

  useEffect(() => {
    setInputValue(value)
  }, [value])

  function handleInput(e) {
    const newValue = regex
      ? String(e.target.value).replace(regex, regexReplace)
      : e.target.value
    setInputValue(newValue)
    e.target.value = newValue
    if (onChange) {
      onChange(e)
    }
  }

  return (
    <Input
      className={styles.inputStyle}
      size="default"
      onChange={handleInput}
      value={inputValue}
      disabled={disabled}
      {...rest}
    />
  )
}

export default memo(CustomInput)
