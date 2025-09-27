import React, { createContext, useState } from 'react'

export const appcontext = createContext({})

const appcontextProvider = ({ children }) => {
  const [update, setUpdate] = useState()

  return (
    <appcontext.Provider
      value={{
        update,
      }}
    >
      {children}
    </appcontext.Provider>
  )
}

export default appcontextProvider
