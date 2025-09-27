import React, { useEffect, useState } from 'react'
import { Divider, Spin } from 'antd'
import { formatMessage } from 'umi'
import { AntdIconProps } from '@ant-design/icons/lib/components/AntdIcon'

/**
 * 
 * @template T
 * 
 * @param {object} props
 * @param {string} props.titleId
 * @param {T} props.payload
 * @param {(item:T)=>void} props.onClick
 * @param {React.FC} props.Icon
 * @returns 
 */
export const ActionButton = ({ payload, onClick, titleId, Icon, hidden }) => {
  const [pressed, setPressed] = useState(false)


  useEffect(() => {
    const id = setTimeout(() => {
      setPressed(false)
    }, 500)

    return () => {
      clearTimeout(id)
    }
  }, [pressed])

  if (hidden) return null

  if (pressed) return <Spin />

  return (
    <span>
      <a
        onClick={() => {
          if (pressed) return
          setPressed(true)
          onClick &&
            onClick(
              payload,
            )
        }}
      >
        {titleId ? formatMessage({ id: titleId }) : ''} {Icon}
      </a>
      <Divider type="vertical" />
    </span>
  )
}
