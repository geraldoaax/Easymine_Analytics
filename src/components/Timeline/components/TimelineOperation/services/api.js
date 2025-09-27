import request from '@/utils/request';

export async function getEquipmentOperation(params) {
  return request('equipment-timeline-operation', {
    method: 'GET',
    params,
  });
}

export async function updateTimelineOperation(params) {
  return request('equipment-timeline-operation', {
    method: 'PUT',
    params,
  });
}

export async function createNewTimelineOperation(params) {
  return request('equipment-timeline-operation', {
    method: 'POST',
    params,
  });
}

export async function listTimelineOperations(params) {
  return request('equipment-timeline-operation', {
    method: 'GET',
    params,
  });
}
