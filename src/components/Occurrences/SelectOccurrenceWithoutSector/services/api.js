import request from '@/utils/request'

export async function fetchOccurrencesWithoutSector({
  equipmentTypeID,
  sectorID,
}) {
  return request('occurrences/occurrence-sector/v1/occurrenceWithoutSector', {
    method: 'GET',
    params: { SetorID: sectorID, EquipamentoTipoID: equipmentTypeID },
  })
}
