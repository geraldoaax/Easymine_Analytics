import { InputNumber } from 'antd'
import { memo } from 'react'
import styles from './index.less'
import { MinusOutlined } from '@ant-design/icons'

const RangeSelectGenerics = ({ value, onChange }) => {
  const handleChangeMax = max => {
    onChange({
      ...value,
      max,
    })
  }

  const handleChangeMin = min => {
    onChange({
      ...value,
      min,
    })
  }

  return (
    <div className={styles.inputRange}>
      <InputNumber
        className={styles.inputNumber}
        onChange={handleChangeMin}
        value={value.min}
        placeholder="Min"
      />
      <MinusOutlined />
      <InputNumber
        className={styles.inputNumber}
        onChange={handleChangeMax}
        value={value.max}
        placeholder="Max"
      />
    </div>
  )
}

export const ReportSelectGenericsRange = memo(({ value, onChange }) => {
  return <RangeSelectGenerics value={value} onChange={onChange} />
})
