import React, { useEffect, useState } from 'react'
import IconButton from '@/components/GlobalHeader/IconButton'
import { formatMessage } from 'umi'
import { TruckIcon } from './truckIcon'
import { TruckFilledIcon } from './truckFilledIcon'


const titleId = 'infraction.alert.title'


/**
 * 
 * @param {Object} props
 * @param {()=>void} props.onClick
 * @param {string} [props.className]
 * @param {number} props.count
 * @returns 
 */
function ShortcutButtonInfractionAlert({ onClick, className, count }) {

  const [color, setColor] = useState('white')

  const Icon = count > 0
    ? <TruckFilledIcon className={className} color={color} />
    : <TruckIcon className={className} />


  const blink = () => {
    setColor(color => (color === 'red' ? 'white' : 'red'))
  }

  useEffect(() => {
    const id = setInterval(blink, 800)
    return () => clearInterval(id)
  }, [count])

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

export default ShortcutButtonInfractionAlert
