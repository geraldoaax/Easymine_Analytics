import React, { useEffect, useState, useMemo } from 'react'
import IconButton from '@/components/GlobalHeader/IconButton'
import { formatMessage } from 'umi'
import { useParameterAsBoolean, useParameterAsNumber } from '@/Hooks/useParameter'
import { OmissionFilledIcon } from './OmissionFilledIcon'


const titleId = 'operation.omission.alert.title'


/**
 * 
 * @param {Object} props
 * @param {()=>void} props.onClick
 * @param {string} [props.className]
 * @param {number} props.count
 * @returns 
 */
function ShortcutButtonOmission({ onClick, className, count }) {

  const enabledOnStoped = useParameterAsNumber(120, 0);
  const enabledWithoutActivityMoving = useParameterAsBoolean(121, 0);
  const enabled = useMemo(() => {
    return enabledOnStoped > 0 || enabledWithoutActivityMoving > 0
  }, [enabledOnStoped, enabledWithoutActivityMoving])


  const [color, setColor] = useState('white')

  const Icon = count > 0
    ? <OmissionFilledIcon className={className} color={color} />
    : <OmissionFilledIcon className={className} color={'#B2B2B2'} />


  const blink = () => {
    setColor(color => (color === 'red' ? 'white' : 'red'))
  }

  useEffect(() => {
    const id = setInterval(blink, 800)
    return () => clearInterval(id)
  }, [count])

  // if (!enabled) return null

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

export default ShortcutButtonOmission
