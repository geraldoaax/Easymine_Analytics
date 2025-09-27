import React from 'react'

export default function Header({ title, children }) {
  //reader recebe as props (Destruturação props.thitle)
  //children - Todo conteúdo que a Tag recebeu
  return (
    <header>
      <h1>{title}</h1>
      {children}
    </header>
  )
}
