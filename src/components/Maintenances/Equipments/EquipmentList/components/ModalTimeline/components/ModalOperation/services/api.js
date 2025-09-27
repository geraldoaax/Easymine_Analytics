import request from '@/utils/request';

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
