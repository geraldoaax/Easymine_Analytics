import { EquipmentModelFilter } from './components/EquipmentModelFilter'
import { EquipmentTrackingFilter } from './components/EquipmentTrackingFilter'
import { EquipmentTypeFilter } from './components/EquipmentTypeFilter'
import { FilterContext } from './context'

export const MapFilters = ({ children, options, onFilterChange }) => {
  return (
    <FilterContext.Provider
      value={{
        options,
        onFilterChange,
      }}
    >
      {children}
    </FilterContext.Provider>
  )
}

MapFilters.EquipmentType = EquipmentTypeFilter
MapFilters.EquipmentModel = EquipmentModelFilter
MapFilters.EquipmentTracking = EquipmentTrackingFilter
