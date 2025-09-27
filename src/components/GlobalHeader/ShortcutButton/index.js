import React from 'react'
import IconButton from '../IconButton'
import { history, formatMessage } from 'umi'

function ShortcutButton({ titleId, path, Icon }) {
  const navigate = path => {
    history.push(path || '/')
  }

  return (
    <IconButton
      title={formatMessage({ id: titleId })}
      onClick={() => {
        navigate(path)
      }}
      Icon={Icon}
    />
  )
}

export default ShortcutButton
