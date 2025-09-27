import { Input, Button } from 'antd'
import { formatMessage } from 'umi'
import Styles from './index.less'
import { useEffect } from 'react'

export function ColorPicker({ value, onChange, onClick }) {
  const trim = value => {
    if (typeof value !== 'string') return null
    return value.trim()
  }

  return (
    <div className={Styles.container}>
      <div className={Styles['color-container']}>
        <Input value={trim(value)} onChange={onChange} type="color" />
      </div>
      <div className={Styles['button-container']}>
        <Button onClick={onClick}>
          {formatMessage({ id: 'occurrence.color.reset' })}
        </Button>
      </div>
    </div>
  )
}
