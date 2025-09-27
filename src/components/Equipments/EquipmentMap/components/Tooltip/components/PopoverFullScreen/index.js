import { memo, useEffect, useState } from 'react'

export const PopoverFullScreen = memo(({ children, hint }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [isMouseOver, setIsMouseOver] = useState(false)

  const handleEnter = () => {
    setIsMouseOver(true)
  }

  const handleLeave = () => {
    setIsMouseOver(false)
    setIsOpen(false)
  }

  useEffect(() => {
    const id = setTimeout(() => {
      if (isMouseOver) {
        setIsOpen(true)
      }
    }, 1500)
    return () => clearTimeout(id)
  }, [isMouseOver])

  return (
    <div onMouseEnter={handleEnter} onMouseLeave={handleLeave}>
      {children}
      {isOpen && (
        <div
          style={{
            position: 'absolute',
            top: 50,
            right: 10,
            width: 500,
            padding: 10,
            zIndex: 99999,
            backgroundColor: '#2D2D3B',
          }}
        >
          {hint}
        </div>
      )}
    </div>
  )
})
