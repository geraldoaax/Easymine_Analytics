import React, { useEffect, useState } from 'react'
import IconButton from '@/components/GlobalHeader/IconButton'
import { formatMessage } from 'umi'
import { SelectOutlined } from '@ant-design/icons'
import { useParameterAsBoolean } from '@/Hooks/useParameter'

const titleId = 'operation.select.material.alert.title'


/**
 * 
 * @param {Object} props
 * @param {()=>void} props.onClick
 * @param {string} [props.className]
 * @param {number} props.count
 * @returns 
 */
function ShortcutButtonChangedBySelectMaterial({ onClick, className, count }) {

  const enabled = useParameterAsBoolean(114, false);
  const [color, setColor] = useState('white')

  const Icon = count > 0
    ? <SelectOutlined className={className} style={{ color }} />
    : <SelectOutlined className={className} />


  const blink = () => {
    setColor(color => (color === 'red' ? 'white' : 'red'))
  }

  useEffect(() => {
    const id = setInterval(blink, 800)
    return () => clearInterval(id)
  }, [count])

  if (!enabled) return null

  return (
    <IconButton
      title={formatMessage({ id: titleId })}
      onClick={onClick}
      Icon={Icon}
      overflowCount={999}
      count={count}
      badgeColor="#fcaf16"
    />
  )
}

export default ShortcutButtonChangedBySelectMaterial
