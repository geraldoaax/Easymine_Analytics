import request from '@/utils/request';

export async function getEquipmentOccurrence(params) {
  return request('equipment-controlhours', {
    method: 'GET',
    params,
  });
}

export async function updateTimelineOccurrence(params) {
  return request('equipment-timeline', {
    method: 'PUT',
    params,
  });
}

export async function createNewTimelineOcurrence(params) {
  return request('equipment-timeline', {
    method: 'POST',
    params,
  });
}

export async function listEquipmentsControlHours(params) {
  return request('equipment-controlhours', {
    method: 'GET',
    params,
  });
}

export async function getOcorrenceById(param) {
  return request('equipment-ocorrence-by-id', {
    method: 'GET',
    params: { ocorrenceID: param },
  });
}
