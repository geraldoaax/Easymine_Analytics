import React, { useCallback, useState } from 'react'
import { Radio } from 'antd'
import { formatMessage } from 'umi'
import styles from './index.less'

import { get, map } from 'lodash'

import { memo } from 'react'
import { configureCookiesClient, getCookies } from '@/utils/cookies'

function SelectClient() {
  const [clienteNumber, setClienteNumber] = useState(
    getCookies('client') ? +getCookies('client') : 0
  )

  const clients = JSON.parse(API_URL_MULTCONFIG)

  const onChange = useCallback(e => {
    configureCookiesClient(e.target.value)
    setClienteNumber(e.target.value)
    window.location.reload()
  })

  configureCookiesClient(clienteNumber)

  return (
    <>
      <span className={styles.title}>
        {formatMessage({ id: 'title.radiogroup.unity' })}
      </span>
      <Radio.Group
        className={styles.inputStyle}
        onChange={onChange}
        value={clienteNumber}
      >
        {clients.map(client => {
          return (
            <Radio
              className={styles.radioStyle}
              key={client.id}
              value={client.id}
            >
              {client.name}
            </Radio>
          )
        })}
      </Radio.Group>
    </>
  )
}

export default memo(SelectClient)
