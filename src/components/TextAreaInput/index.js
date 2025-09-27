import React from 'react'
import { formatMessage } from 'umi'
import { Input } from 'antd'

const { TextArea } = Input

function TextAreaInput({ ...rest }) {
  return (
    <TextArea
      maxLength={255}
      minLength={1}
      placeholder={formatMessage({
        id: 'app.settings.placeholder.Note',
      })}
      {...rest}
    />
  )
}

export default TextAreaInput
