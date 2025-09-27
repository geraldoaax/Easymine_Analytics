import { Popover } from 'antd'
import { Label } from './components/Label'
import { List } from './components/List'
import { Title } from './components/Title'
import { memo } from 'react'
import { useViewMap } from '@/components/Map/V2/Map/MapContext'
import { PopoverFullScreen } from './components/PopoverFullScreen'

export const Tooltip = memo(({ children, hint, ...props }) => {
  const { isFullScreen } = useViewMap()

  if (isFullScreen) {
    return <PopoverFullScreen hint={hint}>{children}</PopoverFullScreen>
  }

  return (
    <Popover
      placement="top"
      mouseEnterDelay={1.0}
      mouseLeaveDelay={0.1}
      {...props}
      title={hint ? hint : null}
    >
      <div>{children}</div>
    </Popover>
  )
})

Tooltip.Label = Label
Tooltip.List = List
Tooltip.Title = Title
