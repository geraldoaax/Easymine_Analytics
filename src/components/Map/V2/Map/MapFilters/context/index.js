import { createContext, useContext } from 'react'

export const FilterContext = createContext()

export const useFilterContext = () => {
  const context = useContext(FilterContext)

  if (!context)
    throw new Error('useFilterContext must be used within a FilterProvider')

  return context
}
