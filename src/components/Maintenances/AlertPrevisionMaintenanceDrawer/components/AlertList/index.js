import { List } from 'antd'
import { useEffect, useState } from 'react'
import { AlertItem } from '../AlertItem'

export const ListAlert = ({ data, onAccept, onReject }) => {
  return (
    <List>
      {data.map(item => (
        <AlertItem
          key={item.ID}
          id={item.ID}
          tag={item.TAG}
          service={item.Servico}
          quantity={item.Quantidade}
          value={item.Valor}
          target={item.Alvo}
          onAccept={onAccept}
          onReject={onReject}
        />
      ))}
    </List>
  )
}
