import React, { useEffect, useState } from 'react'
import IconButton from '@/components/GlobalHeader/IconButton'
import { history, formatMessage } from 'umi'
import { FundFilled, FundOutlined } from '@ant-design/icons'

const titleId = 'maintenance.alert.title'

function ShortcutButtonAlert({ onClick, className, count }) {
  const [color, setColor] = useState('red')

  const Icon = count ? (
    <FundFilled className={className} style={{ color }} />
  ) : (
    <FundOutlined className={className} />
  )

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

export default ShortcutButtonAlert
