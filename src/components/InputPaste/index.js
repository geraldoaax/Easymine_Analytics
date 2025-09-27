import { memo, useState } from 'react'
import styles from './index.less'

function InputPaste({ onPaste, children, ...inputRest }) {
  const [value, setValue] = useState('')

  const handlePaste = e => {
    const pastedValue = e.clipboardData?.getData('Text')
    onPaste && onPaste(pastedValue)
    setValue('')
  }

  const handleKeyDown = e => {
    if (!e.ctrlKey || e.key.toLowerCase() !== 'v') {
      e.preventDefault()
    }
  }

  return (
    <div className={styles.divContent}>
      <input
        {...inputRest}
        className={styles.inputPaste}
        value={value}
        onKeyDown={handleKeyDown}
        onPaste={handlePaste}
      />
      {children}
    </div>
  )
}

export default memo(InputPaste)
