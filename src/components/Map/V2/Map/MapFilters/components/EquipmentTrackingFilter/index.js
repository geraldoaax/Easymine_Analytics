import { useEffect, useState } from 'react'
import { FilterButton } from '../FilterButton'
import { useFilterContext } from '../../context'
import { usePersistState } from '@/Hooks/usePersistState'
import { useViewMap } from '../../../MapContext'

const PROPERTY_VALUE_NAME = 'EquipamentoTipoRastreamentoID'
const PROPERTY_LABEL_NAME = 'EquipamentoTipoRastreamentoDescricao'
const TITLE_ID = 'mapFilter.tracking'

export const EquipmentTrackingFilter = () => {
  const { persistKey } = useViewMap()

  const [selectedKey, setSelectedKey] = usePersistState(
    `${persistKey}.Filter.${PROPERTY_VALUE_NAME}.selected`,
    '-1'
  )
  const { options, onFilterChange } = useFilterContext()

  const filterMap = item => ({
    value: item[PROPERTY_VALUE_NAME],
    label: item[PROPERTY_LABEL_NAME],
  })

  const updateEquipmentFilter = value => {
    const predicate = item =>
      item[PROPERTY_VALUE_NAME] === value || value === -1

    onFilterChange && onFilterChange(PROPERTY_VALUE_NAME, predicate, filterMap)
  }

  const handleMenuClick = key => {
    setSelectedKey(key)
  }

  useEffect(() => {
    updateEquipmentFilter(Number(selectedKey))
  }, [selectedKey])

  return (
    <FilterButton
      options={options}
      propertyName={PROPERTY_VALUE_NAME}
      onClick={handleMenuClick}
      selectedKey={selectedKey}
      titleId={TITLE_ID}
    />
  )
}
