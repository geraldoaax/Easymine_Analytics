import React, { useEffect, useState, useMemo } from 'react'
import IconButton from '@/components/GlobalHeader/IconButton'
import { formatMessage } from 'umi'
import { useParameterAsBoolean } from '@/Hooks/useParameter'
import { TipppinFilledIcon } from './TipppinFilledIcon'


const titleId = 'operation.fence.alert.title'


/**
 * 
 * @param {Object} props
 * @param {()=>void} props.onClick
 * @param {string} [props.className]
 * @param {number} props.count
 * @returns 
 */
function ShortcutButtonLoadingTippingOutFence({ onClick, className, count }) {

  const enabled = useParameterAsBoolean(113, false);

  const [color, setColor] = useState('white')

  const Icon = count > 0
    ? <TipppinFilledIcon className={className} color={color} />
    : <TipppinFilledIcon className={className} color={'#B2B2B2'} />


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

export default ShortcutButtonLoadingTippingOutFence
